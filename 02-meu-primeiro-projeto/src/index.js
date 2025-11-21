const player1 = {
  nome: "Mario",
  velocidade: 4,
  manobrabilidade: 3,
  poder: 3,
  pontos: 0,
};

const player2 = {
  nome: "Bowser",
  velocidade: 5,
  manobrabilidade: 2,
  poder: 5,
  pontos: 0,
};

async function rollDice() {
  // async é bem dizer fazer com que cada função rode uma por vez. Assim que uma terminar a outra começa. Sem a definição de async, iriam rodar todas ao mesmo tempo
  return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock() {
  let random = Math.random();
  let result;

  switch (true) {
    case random < 0.33:
      result = "Reta";
      break;

    case random < 0.66:
      result = "Curva";
      break;

    default:
      result = "Confronto";
  }
  return result;
}

async function logRollResult(characterName, block, diceResult, attribute) {
  console.log(`${characterName} rolou um dado de ${block} ${diceResult} + ${attribute} = ${attribute + diceResult}`); //encapsulamento de função, ou seja, pegar uma mesma função que estav sendo repetida em varios escopos e transforma-la em uma função só reutilizavel
}

async function playRaceEngine(character1, character2) {
  for (let round = 1; round <= 5; round++) {
    console.log(`🏁 Rodada ${round}\n`);
    console.log(`🔴 ${character1.nome} = ${character1.pontos}`);
    console.log(`🔵 ${character2.nome} = ${character2.pontos}`);

    // sortear bloco
    let block = await getRandomBlock();
    console.log(`Bloco: ${block}`);

    // rolar os dados
    let diceResult1 = await rollDice();
    let diceResult2 = await rollDice();

    // teste de habilidade
    let totalTestSkill1 = 0;
    let totalTestSkill2 = 0;

    if (block === "Reta") {
      totalTestSkill1 = diceResult1 + character1.velocidade;
      totalTestSkill2 = diceResult2 + character2.velocidade;

      if (totalTestSkill1 === totalTestSkill2) {
        console.log("EMPATE NAS VELOCIDADES");
      }

      await logRollResult(character1.nome, "Velocidade", diceResult1, character1.velocidade);
      await logRollResult(character2.nome, "Velocidade", diceResult2, character2.velocidade);
    }
    if (block === "Curva") {
      totalTestSkill1 = diceResult1 + character1.manobrabilidade;
      totalTestSkill2 = diceResult2 + character2.manobrabilidade;

      if (totalTestSkill1 === totalTestSkill2) {
        console.log("EMPATE NAS MANOBRABILIDADES");
      }

      await logRollResult(character1.nome, "Manobrabilidade", diceResult1, character1.manobrabilidade);
      await logRollResult(character2.nome, "Manobrabilidade", diceResult2, character2.manobrabilidade);
    }
    if (block === "Confronto") {
      let powerResult1 = diceResult1 + character1.poder;
      let powerResult2 = diceResult1 + character2.poder;

      console.log(`${character1.nome} confrontou com ${character2.nome}`);
      await logRollResult(character1.nome, "Poder", diceResult1, character1.poder);
      await logRollResult(character2.nome, "Poder", diceResult2, character2.poder);

      if (powerResult1 > powerResult2 && character2.pontos > 0) {
        console.log(`${character1.nome} venceu o confronto! ${character2.nome} perdeu 1 ponto.`);
        character2.pontos--;
      }

      if (powerResult2 > powerResult1 && character1.pontos > 0) {
        console.log(`${character2.nome} venceu o confronto! ${character1.nome} perdeu 1 ponto.`);
        character1.pontos--;
      }

      if (powerResult2 === powerResult1) {
        console.log("EMPATE NENHUM PONTO PERDIDO");
      }
      //   character1.pontos -= powerResult1 > powerResult2 && character2.pontos > 0 ? 1 : 0; //isso aqui é a mesma coisa que os ifs de baixo, porem ternario
      //   character2.pontos -= powerResult2 > powerResult1 && character2.pontos > 0 ? 1 : 0;

      //   if (powerResult1 > powerResult2) {
      //     if (character2.pontos > 0) {
      //       character2.pontos--;
      //     }
      //   }

      //   if (powerResult2 > powerResult1) {
      //     if (character1.pontos > 0) {
      //       character1.pontos--;
      //     }
      //   }
    }

    if (totalTestSkill1 > totalTestSkill2) {
      console.log(`🔴 Winner ${character1.nome}`);
      character1.pontos++;
    } else if (totalTestSkill2 > totalTestSkill1) {
      console.log(`🔵 Winner ${character2.nome}`);
      character2.pontos++;
    }
    console.log("\n===============================\n");
  }
}

async function declareWinner(character1, character2) {
  console.log("🏆RESULTADO FINAL🏆");
  console.log(`${character1.nome}: ${character1.pontos} ponto(s)`);
  console.log(`${character2.nome}: ${character2.pontos} ponto(s)`);

  if (character1.pontos > character2.pontos) console.log(`🏆VENCEDOR: ${character1.nome}`);
  else if (character2.pontos > character1.pontos) console.log(`🏆VENCEDOR: ${character2.nome}`);
  else console.log("A CORRIDA EMPATOU");
}

async function main() {
  console.log("\n🏁Corrida começando...🏁\n");
  console.log(`🔴 ${player1.nome} vs 🔵 ${player2.nome}\n`);

  await playRaceEngine(player1, player2);
  await declareWinner(player1, player2);
}

main();
