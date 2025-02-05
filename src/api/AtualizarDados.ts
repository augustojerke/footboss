import { Campeonato, Prisma, PrismaClient, Time } from '@prisma/client';
import axios from 'axios';

const prisma = new PrismaClient()

export async function atualizarDados() {
	const campeonatos: Campeonato[] = await prisma.campeonato.findMany();

	await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
		await Promise.all(campeonatos.map(c => cadastrarTimes(tx, c)));
		console.log("Cadastro de Times Concluído");

		const times: Time[] = await tx.time.findMany();

		await Promise.all(times.map(t => {
			console.log('-------------Cadastrando Jogadores do Time: ' + t.time_nome + "-------------------");
			return cadastrarJogadores(tx, t);
		}));
	},
		{
			timeout: 10000000
		});
}

async function cadastrarTimes(tx: Prisma.TransactionClient, campeonato: Campeonato) {
	const url = `https://www.sofascore.com/api/v1/unique-tournament/${campeonato.camp_idsofascore}/season/${campeonato.camp_idtemporadasofascore}/teams`
	const times = await axios.get(url)
	for (const time of times.data.teams) {
		const infoTime = await buscarInfosTime(time.id)
		const tecnico = await cadastrarTecnico(tx, infoTime.tecnico)
		const dataFundacao = new Date(infoTime.dataFundacao)
		await tx.time.create({
			data: {
				time_divisao: campeonato.camp_id,
				time_nome: time.name,
				time_idsofascore: time.id,
				time_capacidadeestadio: infoTime.capacidade ?? null,
				time_cidade: infoTime.cidade,
				time_datafundacao: dataFundacao,
				time_estadio: infoTime.estadio,
				time_tag: infoTime.tag,
				tec_id: tecnico.tec_id
			}
		})
	}
}

async function cadastrarJogadores(tx: Prisma.TransactionClient, time: Time) {
	const url = `https://www.sofascore.com/api/v1/team/${time.time_idsofascore}/players`
	const jogadores = await axios.get(url)
	for (const jog of jogadores.data.players) {
		if (!jog.player.position) {
			continue;
		}
		const novoJogador = await tx.jogador.create({
			data: {
				time_id: time.time_id,
				jog_nome: jog.player.name,
				jog_altura: jog.player.height ?? 180,
				jog_datanascimento: new Date(jog.player.dateOfBirthTimestamp ?? "2007-01-01"),
				jog_idsofascore: jog.player.id,
				jog_nacionalidade: jog.player.country.name ?? "Undefined",
				jog_nomecamisa: jog.player.shortName,
				jog_numerocamisa: +jog.player.jerseyNumber,
				jog_pedominante: jog.player.preferredFoot ?? "Right",
				jog_posicao: jog.player.position,
				jog_valormercado: jog.player.proposedMarketValueRaw?.value ?? 15000,
				jog_datacontrato: new Date(jog.player.contractUntilTimestamp ?? "2027-12-12"),
			}
		})
		await cadastrarEstatisticasJogador(tx, novoJogador.jog_id, novoJogador.jog_idsofascore, time);
		console.log("Cadastrado jogador: " + jog.player.name);
	}
}

async function cadastrarEstatisticasJogador(
	tx: Prisma.TransactionClient,
	id_jogador: number,
	id_sofascore: number,
	time: Time
) {
	const nivelTime = await tx.campeonato.findFirst({ where: { camp_id: time.time_divisao } })
	const urlEstatistica = `https://www.sofascore.com/api/v1/player/${id_sofascore}/attribute-overviews`
	try {
		const estatisticasJogador = await axios.get(urlEstatistica);
		await criarEstatistica(tx, id_jogador, estatisticasJogador, nivelTime?.camp_nivel)
	}
	catch {
		await criarEstatisticaRandomica(tx, id_jogador, nivelTime?.camp_nivel);
	}
}

async function criarEstatistica(
	tx: Prisma.TransactionClient,
	id_jogador: number,
	estatisticasJogador: any,
	nivel: any
) {
	const balanco = await calcularBalancoJogador(nivel)
	if (estatisticasJogador.position != 'G') {
		await tx.estatistica.create({
			data: {
				jog_id: id_jogador,
				est_ano: 2025,
				est_ataque: +estatisticasJogador.data.playerAttributeOverviews[1].attacking + balanco,
				est_criatividade: +estatisticasJogador.data.playerAttributeOverviews[1].creativity + balanco,
				est_defesa: +estatisticasJogador.data.playerAttributeOverviews[1].defending + balanco,
				est_overall: await calcularOverall(
					estatisticasJogador.data.playerAttributeOverviews[1],
					balanco
				)
			}
		})
	} else {
		await tx.estatistica.create({
			data: {
				jog_id: id_jogador,
				est_ano: 2025,
				est_ataque: 0,
				est_criatividade: 0,
				est_defesa: await calcularOverallGoleiro(estatisticasJogador, balanco),
				est_overall: await calcularOverallGoleiro(estatisticasJogador, balanco)
			}
		})
	}
}

async function criarEstatisticaRandomica(
	tx: Prisma.TransactionClient,
	id_jogador: number,
	nivel: any
) {
	const balanco = calcularBalancoJogador(nivel)
	await tx.estatistica.create({
		data: {
			jog_id: id_jogador,
			est_ano: 2025,
			est_ataque: 0,
			est_criatividade: 0,
			est_defesa: 0,
			est_overall: 0
		}
	})
}

async function calcularBalancoJogador(nivel: any) {
	switch (nivel) {
		case 1:
			return 8
		case 2:
			return 0
		case 3:
			return -8
		default:
			return 0
	}
}

async function calcularOverall(est: any, balanco: any) {
	return Math.round((est.attacking + est.defending + est.creativity + est.technical + est.tactical + (balanco * 3)) / 5)
}

async function calcularOverallGoleiro(est: any, balanco: any) {
	return Math.round((est.saves + est.aerial + est.anticipation + balanco * 3) / 3)
}

async function cadastrarTecnico(tx: Prisma.TransactionClient, nome: string) {
	return await tx.tecnico.create({ data: { tec_nome: nome } })
}

async function buscarInfosTime(idsofascore: number) {
	const url = `https://www.sofascore.com/api/v1/team/${idsofascore}`
	let info: any = await axios.get(url)
	info = info.data.team
	return {
		tecnico: info.manager?.name ?? null,
		cidade: info.venue?.city?.name ?? null,
		estadio: info.venue?.name ?? null,
		capacidade: info.venue?.capacity ?? null,
		tag: info.nameCode ?? null,
		dataFundacao: info.foundationDateTimestamp ?? null
	}
}

atualizarDados()
