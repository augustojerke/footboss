import { Campeonato, Prisma, PrismaClient, Time } from "@prisma/client";
import axios from "axios";

const prisma = new PrismaClient();

export async function atualizarDados() {
    const campeonatos: Campeonato[] = await prisma.campeonato.findMany();
    await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
        for (const c of campeonatos) {
            await cadastrarTimes(tx, c);
        }
    });
    const times: Time[] = await prisma.time.findMany();
    await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
        for (const t of times) {
            await cadastrarJogadores(tx, t);
        }
    });
}

async function cadastrarTimes(tx: Prisma.TransactionClient, campeonato: Campeonato) {
    const url = `https://www.sofascore.com/api/v1/unique-tournament/${campeonato.camp_idsofascore}/season/${campeonato.camp_idtemporadasofascore}/teams`;
    const times = await axios.get(url);
    for (const time of times.data.teams) {
        const infoTime = await buscarInfosTime(time.id);
        const tecnico = await cadastrarTecnico(tx, infoTime.tecnico);
        const dataFundacao = new Date(infoTime.dataFundacao);
        await tx.time.create({
            data: {
                time_divisao: campeonato.camp_id,
                time_nome: time.name,
                time_idsofascore: time.id,
                time_capacidadeestadio: infoTime.capacidade,
                time_cidade: infoTime.cidade,
                time_datafundacao: dataFundacao,
                time_estadio: infoTime.estadio,
                time_tag: infoTime.tag,
                tec_id: tecnico.tec_id,
            },
        });
    }
}

async function cadastrarJogadores(tx: Prisma.TransactionClient, time: Time) {
    const url = `https://www.sofascore.com/api/v1/team/${time.time_idsofascore}/players`;
    const jogadores = await axios.get(url);
    for(const jog of jogadores.data.players){
        const novoJogador = await tx.jogador.create({
            data:{
                jog_nome: jog.player.name,
                jog_altura: jog.player.height,
                jog_datanascimento: jog.player.dateOfBirthTimestamp,
                jog_idsofascore: jog.player.id,
                jog_nacionalidade: jog.player.country.name,
                jog_nomecamisa: jog.player.shortName,
                jog_numerocamisa: jog.player.jerseyNumber,
                jog_pedominante: jog.player.preferredFoot,
                jog_posicao: jog.player.position,
                jog_valormercado: jog.player.proposedMarketValueRaw.value,
                jog_datacontrato: jog.player.contractUntilTimestamp,
                time_id: time.time_id                                                
            }
        })
        await cadastrarEstatisticasJogador(tx, novoJogador.jog_id, novoJogador.jog_idsofascore, time);        
    }    
}

async function cadastrarEstatisticasJogador(tx: Prisma.TransactionClient, id_jogador: number, id_sofascore: number, time: Time){
    const nivelTime = await tx.campeonato.findFirst({where: { camp_id: time.time_divisao }});
    const urlEstatistica = `https://www.sofascore.com/api/v1/player/${id_sofascore}/attribute-overviews`;
    const estatisticasJogador = await axios.get(urlEstatistica);
    estatisticasJogador.data.error.code == 404 ? 
    criarEstatisticaRandomica(tx, id_jogador, estatisticasJogador, nivelTime?.camp_nivel) : criarEstatistica(tx, id_jogador, estatisticasJogador, nivelTime?.camp_nivel);  
}

async function criarEstatistica(tx: Prisma.TransactionClient, id_jogador: number, estatisticasJogador: any, nivel: any){    
    let balanco;
    if(nivel == 1){
        balanco = 10;
    }
    if(nivel == 3){
        balanco = -5;
    }
    await tx.estatistica.create({
        data:{
            jog_id: id_jogador,
            est_ano: 2025,
            est_ataque: estatisticasJogador.data.averageAttributeOverviews.attacking,
            est_criatividade: estatisticasJogador.data.averageAttributeOverviews.creativity,
            est_defesa: estatisticasJogador.data.averageAttributeOverviews.defending,
            est_overall: await calcularOverall(estatisticasJogador.data.averageAttributeOverviews, balanco)            
        }
    })
}

async function criarEstatisticaRandomica(tx: Prisma.TransactionClient, id_jogador: number, estatisticasJogador: any, nivel: any){
    await tx.estatistica.create({
        data:{
            jog_id: id_jogador,
            est_ano: 2025,
            est_ataque: estatisticasJogador.data.averageAttributeOverviews.attacking,
            est_criatividade: estatisticasJogador.data.averageAttributeOverviews.creativity,
            est_defesa: estatisticasJogador.data.averageAttributeOverviews.defending,
            est_overall: 0        
        }
    })
}

async function calcularOverall(est: any, balanco: number){
    return Math.round((est.attacking + est.defending + est.creativity + (balanco*3)) / 3);    
}
 
async function cadastrarTecnico(tx: Prisma.TransactionClient, nome: string) {
    return await tx.tecnico.create({ data: { tec_nome: nome } });
}

async function buscarInfosTime(idsofascore: number) {
    const url = `https://www.sofascore.com/api/v1/team/${idsofascore}`;
    let info: any = await axios.get(url);
    info = info.data.team;
    return {
        tecnico: info.manager?.name ?? null,
        cidade: info.venue?.city?.name ?? null,
        estadio: info.venue?.name ?? null,
        capacidade: info.venue?.capacity ?? null,
        tag: info.nameCode ?? null,
        dataFundacao: info.foundationDateTimestamp ?? null,
    };
}

atualizarDados();
