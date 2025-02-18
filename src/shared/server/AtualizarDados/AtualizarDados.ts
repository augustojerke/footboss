import { Campeonato, Prisma, PrismaClient, Time } from '@prisma/client';
import axios from 'axios';
import { criarCampeonatos } from '../Campeonato/Campeonato';
import { criarCalendario } from '../CriarCalendario/CriarCalendario';

const prisma = new PrismaClient()

export async function atualizarDados(event: any) {
	await deletarTabelas();
	event.sender.send("onAtualizarDados", 0);
	await criarCampeonatos();
	event.sender.send("onAtualizarDados", 5);
	const campeonatos = await prisma.campeonato.findMany();
	event.sender.send("onAtualizarDados", 10);

	await prisma.$transaction(async (tx) => {
		await Promise.all(
			campeonatos.map(async (c) => {
				await cadastrarTimes(tx, c);
				event.sender.send("onAtualizarDados", 15);
			})
		);

		const times = await tx.time.findMany();
		event.sender.send("onAtualizarDados", 30);
		await Promise.all(
			times.map(async (t) => {
				await cadastrarJogadores(tx, t);
				event.sender.send("onAtualizarDados", 60);
			})
		);

		await balancearMelhoresJogadores(tx);
		event.sender.send("onAtualizarDados", 80);
		await preencherJogadoresZerados(tx);
		event.sender.send("onAtualizarDados", 90);
		await criarCalendario(tx);
		event.sender.send("onAtualizarDados", 100);
	}, {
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
		if (!jog.player.position || !jog.player.dateOfBirthTimestamp) {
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
				jog_posicao: await buscarPosicaoJogador(jog.player.position, jog.player.id),
				jog_valormercado: jog.player.proposedMarketValueRaw?.value ?? 15000,
				jog_datacontrato: new Date(jog.player.contractUntilTimestamp ?? "2027-12-12"),
			}
		})
		await cadastrarEstatisticasJogador(tx, novoJogador.jog_id, novoJogador.jog_idsofascore, time, jog.player.position, jog);
	}
}

async function cadastrarEstatisticasJogador(
	tx: Prisma.TransactionClient,
	id_jogador: number,
	id_sofascore: number,
	time: Time,
	posicao: any,
	jog: any
) {
	const nivelTime = await tx.campeonato.findFirst({ where: { camp_id: time.time_divisao } })
	const urlEstatistica = `https://www.sofascore.com/api/v1/player/${id_sofascore}/attribute-overviews`
	try {
		const estatisticasJogador = await axios.get(urlEstatistica);
		await criarEstatistica(tx, id_jogador, estatisticasJogador, nivelTime?.camp_nivel, posicao, jog)
	}
	catch {
		await criarEstatisticaRandomica(tx, id_jogador);
	}
}

async function criarEstatistica(tx: Prisma.TransactionClient, id_jogador: number, estatisticasJogador: any, nivel: any, posicao: any, jog: any) {
	const balanco = await calcularBalancoJogador(nivel, jog);
	if (posicao != 'G') {
		await tx.estatistica.create({
			data: {
				jog_id: id_jogador,
				est_ano: 2025,
				est_ataque: Math.round((+estatisticasJogador.data.playerAttributeOverviews[0].attacking) / 2),
				est_criatividade: Math.round((+estatisticasJogador.data.playerAttributeOverviews[0].creativity) / 2),
				est_defesa: Math.round((+estatisticasJogador.data.playerAttributeOverviews[0].defending) / 2),
				est_overall: Math.round(await calcularOverall(estatisticasJogador.data.playerAttributeOverviews[0], balanco) / 2)
			}
		})
	} else {
		await tx.estatistica.create({
			data: {
				jog_id: id_jogador,
				est_ano: 2025,
				est_ataque: 0,
				est_criatividade: 0,
				est_defesa: Math.round(await calcularOverallGoleiro(estatisticasJogador.data.playerAttributeOverviews[0], balanco) / 2),
				est_overall: Math.round(await calcularOverallGoleiro(estatisticasJogador.data.playerAttributeOverviews[0], balanco) / 2)
			}
		})
	}
}

async function criarEstatisticaRandomica(
	tx: Prisma.TransactionClient,
	id_jogador: number,
) {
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

async function calcularBalancoJogador(nivel: any, jog: any) {
	let valorMercadoJogador = 0;
	if (jog != null) {
		valorMercadoJogador = Math.round(jog.player.proposedMarketValueRaw.value / 1000000);
		if (valorMercadoJogador > 30) {
			valorMercadoJogador = Math.round(valorMercadoJogador / 3);
		}
		else if (valorMercadoJogador > 15) {
			valorMercadoJogador = Math.round(valorMercadoJogador / 2);
		}
	}
	switch (nivel) {
		case 1:
			return 12 + valorMercadoJogador
		case 2:
			return valorMercadoJogador
		case 3:
			return -10 + valorMercadoJogador
		default:
			return valorMercadoJogador
	}
}

async function calcularOverall(est: any, balanco: any) {
	return Math.round((est.attacking + est.defending + est.creativity + est.technical + est.tactical + (balanco * 8)) / 5)
}

async function calcularOverallGoleiro(est: any, balanco: any) {
	return Math.round((est.saves + est.aerial + est.anticipation + (balanco * 3)) / 3)
}

async function cadastrarTecnico(tx: Prisma.TransactionClient, nome: string) {
	return await tx.tecnico.create({ data: { tec_nome: nome ?? "" } })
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

async function balancearMelhoresJogadores(tx: Prisma.TransactionClient) {
	const time = await tx.time.findMany();
	for (let t of time) {
		let melhoresJogadores = await tx.estatistica.findMany({
			where: {
				jogador: {
					time_id: t.time_id
				}
			},
			include: {
				jogador: true
			},
			orderBy: {
				est_overall: 'desc'
			},
			take: 10
		})
		for (let jog of melhoresJogadores) {
			let est = await tx.estatistica.findFirst({
				where: {
					jog_id: jog.jog_id
				}
			});
			if (est) {
				if (est.est_ataque) est.est_ataque += 3;
				est.est_criatividade += 3;
				est.est_defesa += 3;
				est.est_overall += 3;
			}
			await tx.estatistica.update({
				where: {
					est_id: est?.est_id
				},
				data: {
					est_ataque: est?.est_ataque,
					est_defesa: est?.est_defesa,
					est_criatividade: est?.est_criatividade,
					est_overall: est?.est_overall,
					est_ano: est?.est_ano
				}
			})
		}
	}
}

async function buscarPosicaoJogador(posicao: any, id: any) {
	const url = `https://www.sofascore.com/api/v1/player/${id}/characteristics`;
	let info = await axios.get(url);
	if (info.data.positions.length > 0) {
		let posicoes = info.data.positions.join(", ");
		posicoes = posicoes.replace(/ST/g, "ATA");
		posicoes = posicoes.replace(/LW/g, "PE");
		posicoes = posicoes.replace(/RW/g, "PD");
		posicoes = posicoes.replace(/AM/g, "MEI");
		posicoes = posicoes.replace(/ML/g, "MC");
		posicoes = posicoes.replace(/MC/g, "MC");
		posicoes = posicoes.replace(/MR/g, "MC");
		posicoes = posicoes.replace(/DM/g, "VOL");
		posicoes = posicoes.replace(/DL/g, "LE");
		posicoes = posicoes.replace(/DC/g, "ZAG");
		posicoes = posicoes.replace(/DR/g, "LD");
		posicoes = posicoes.replace(/GK/g, "GOL");
		return posicoes
	}
	else {
		switch (posicao) {
			case 'F': return "ATA, PE, PD";
			case 'M': return "MEI, MC, VOL";
			case 'D': return "ZAG, LD, LE";
			case 'G': return "GOL";
			default: return "";
		}
	}
}

async function preencherJogadoresZerados(tx: Prisma.TransactionClient) {
	const times = await tx.time.findMany();
	for (let time of times) {
		let jogadoresZerados = await tx.estatistica.findMany({
			where: {
				est_overall: 0
			},
			include: {
				jogador: true
			}
		});
		let nivelTime = await tx.campeonato.findFirst({
			where: {
				camp_id: time.time_divisao
			}
		});
		if (nivelTime?.camp_nivel == 1) {
			for (let jog of jogadoresZerados) {
				await tx.estatistica.update({
					where: {
						est_id: jog.est_id
					},
					data: {
						est_ataque: jog.jogador.jog_posicao == 'GOL' ? 0 : Math.floor(Math.random() * (28 - 22 + 1)) + 22,
						est_criatividade: jog.jogador.jog_posicao == 'GOL' ? 0 : Math.floor(Math.random() * (28 - 22 + 1)) + 22,
						est_defesa: Math.floor(Math.random() * (28 - 22 + 1)) + 22,
						est_overall: Math.floor(Math.random() * (28 - 22 + 1)) + 22,
						est_ano: jog.est_ano
					}
				})
			}
		}
		if (nivelTime?.camp_nivel == 2) {
			for (let jog of jogadoresZerados) {
				await tx.estatistica.update({
					where: {
						est_id: jog.est_id
					},
					data: {
						est_ataque: jog.jogador.jog_posicao == 'GOL' ? 0 : Math.floor(Math.random() * (21 - 17 + 1)) + 17,
						est_criatividade: jog.jogador.jog_posicao == 'GOL' ? 0 : Math.floor(Math.random() * (21 - 17 + 1)) + 17,
						est_defesa: Math.floor(Math.random() * (21 - 17 + 1)) + 17,
						est_overall: Math.floor(Math.random() * (21 - 17 + 1)) + 17,
						est_ano: jog.est_ano
					}
				})
			}
		}
		if (nivelTime?.camp_nivel == 3) {
			for (let jog of jogadoresZerados) {
				await tx.estatistica.update({
					where: {
						est_id: jog.est_id
					},
					data: {
						est_ataque: jog.jogador.jog_posicao == 'GOL' ? 0 : Math.floor(Math.random() * (17 - 12 + 1)) + 12,
						est_criatividade: jog.jogador.jog_posicao == 'GOL' ? 0 : Math.floor(Math.random() * (17 - 12 + 1)) + 12,
						est_defesa: Math.floor(Math.random() * (17 - 12 + 1)) + 12,
						est_overall: Math.floor(Math.random() * (17 - 12 + 1)) + 12,
						est_ano: jog.est_ano
					}
				})
			}
		}
	}
}

async function deletarTabelas() {
	await prisma.partida.deleteMany();
	await prisma.$executeRaw`DELETE FROM sqlite_sequence WHERE name='Partida';`
	await prisma.estatistica.deleteMany();
	await prisma.$executeRaw`DELETE FROM sqlite_sequence WHERE name='Estatistica';`
	await prisma.jogador.deleteMany();
	await prisma.$executeRaw`DELETE FROM sqlite_sequence WHERE name='Jogador';`
	await prisma.time.deleteMany();
	await prisma.$executeRaw`DELETE FROM sqlite_sequence WHERE name='Time';`
	await prisma.tecnico.deleteMany();
	await prisma.$executeRaw`DELETE FROM sqlite_sequence WHERE name='Tecnico';`
	await prisma.campeonato.deleteMany();
	await prisma.$executeRaw`DELETE FROM sqlite_sequence WHERE name='Campeonato';`
}