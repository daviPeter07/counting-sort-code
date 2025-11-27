function countingSort(arr) {
  //encontra o maior valor (ex: [1,2,4,10] → maxValue = 10)
  const maxValue = Math.max(...arr);

  //cria array de contagem com (maxValue + 1) posições preenchidas com 0
  const countArray = new Array(maxValue + 1).fill(0);

  //conta quantas vezes cada valor aparece [1,2,4,10] → countArray = [0,1,1,0,1,0,0,0,0,0,1]
  for (let i = 0; i < arr.length; i++) {
    countArray[arr[i]]++;
  }

  //transforma contagens em posições acumuladas [0,1,1,0,1,...] → [0,1,2,2,3,...]
  for (let i = 1; i <= maxValue; i++) {
    countArray[i] += countArray[i - 1];
  }

  //cria array para armazenar resultado ordenado
  const outputArray = new Array(arr.length);

  //constrói array ordenado percorrendo de trás para frente (mantém estabilidade)
  //exemplo: [1,2,4,10] → outputArray = [1,2,4,10]
  for (let i = arr.length - 1; i >= 0; i--) {
    const value = arr[i];
    const position = countArray[value] - 1;
    outputArray[position] = value;
    countArray[value]--;
  }

  return outputArray;
}

//exemplo de uso
const arrayOriginal = [4, 2, 2, 8, 3, 3, 1];
console.log('Array original:', arrayOriginal);
const arrayOrdenado = countingSort(arrayOriginal);
console.log('Array ordenado:', arrayOrdenado);

// //exemplo que daria erro: array com números negativos
// const arrayComErro = [-1, 5, 3, -2];
// countingSort(arrayComErro); // ERRO: tenta acessar countArray[-1] que não existe