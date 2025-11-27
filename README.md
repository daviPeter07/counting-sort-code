# Explicação do Código - Counting Sort

## Função countingSort

### Linha 1: `function countingSort(arr) {`
Declara a função chamada `countingSort` que recebe um parâmetro `arr`, que é o array que será ordenado.

### Linha 3: `const maxValue = Math.max(...arr);`
Encontra o maior valor presente no array. O operador `...` (spread) espalha os elementos do array como argumentos separados para a função `Math.max()`. O resultado é armazenado na constante `maxValue`.

### Linha 6: `const countArray = new Array(maxValue + 1).fill(0);`
Cria um novo array com `maxValue + 1` posições. O método `.fill(0)` preenche todas as posições com o valor zero. Este array será usado para contar quantas vezes cada valor aparece no array original.

### Linha 9: `for (let i = 0; i < arr.length; i++) {`
Inicia um loop que percorre todos os elementos do array original. A variável `i` começa em 0 e incrementa até chegar ao último índice do array (`arr.length - 1`).

### Linha 10: `countArray[arr[i]]++;`
Para cada elemento do array original, acessa a posição correspondente no `countArray` e incrementa o valor em 1. Isso conta quantas vezes cada valor aparece no array.

### Linha 14: `for (let i = 1; i <= maxValue; i++) {`
Inicia um segundo loop que percorre o `countArray` a partir do índice 1 até o `maxValue`. Este loop transforma as contagens em posições acumuladas.

### Linha 15: `countArray[i] += countArray[i - 1];`
Soma o valor atual do `countArray` com o valor da posição anterior. Isso calcula quantos elementos são menores ou iguais a cada valor, indicando a posição final de cada elemento no array ordenado.

### Linha 19: `const outputArray = new Array(arr.length);`
Cria um novo array vazio com o mesmo tamanho do array original. Este array armazenará o resultado ordenado.

### Linha 23: `for (let i = arr.length - 1; i >= 0; i--) {`
Inicia um terceiro loop que percorre o array original de trás para frente. Começa no último índice (`arr.length - 1`) e vai até o índice 0. Percorrer de trás para frente mantém a estabilidade do algoritmo.

### Linha 24: `const valor = arr[i];`
Armazena o valor do elemento na posição `i` do array original na variável `valor`.

### Linha 25: `const posicao = countArray[valor] - 1;`
Calcula a posição onde o elemento deve ser colocado no array ordenado. O `countArray[valor]` indica quantos elementos são menores ou iguais, e subtrai 1 porque arrays começam no índice 0.

### Linha 26: `outputArray[posicao] = valor;`
Coloca o valor na posição correta do array de saída (`outputArray`).

### Linha 27: `countArray[valor]--;`
Decrementa a contagem desse valor no `countArray`. Isso garante que se houver outro elemento com o mesmo valor, ele será colocado na posição anterior.

### Linha 30: `return outputArray;`
Retorna o array ordenado como resultado da função.

## Exemplo de uso

### Linha 34: `const arrayOriginal = [4, 2, 2, 8, 3, 3, 1];`
Cria um array de exemplo com números desordenados para testar a função.

### Linha 35: `console.log('Array original:', arrayOriginal);`
Exibe no console o array original antes da ordenação.

### Linha 36: `const arrayOrdenado = countingSort(arrayOriginal);`
Chama a função `countingSort` passando o array original como argumento e armazena o resultado na variável `arrayOrdenado`.

### Linha 37: `console.log('Array ordenado:', arrayOrdenado);`
Exibe no console o array após a ordenação.

## Limitação

### Linhas 39-41: Exemplo comentado com números negativos
O código comentado mostra um exemplo de array que causaria erro. O Counting Sort não funciona com números negativos porque tentaria acessar índices negativos no `countArray`, o que não é possível em JavaScript.

### Etapas resumidas :

1. Encontrar maxValue
   ↓
2. Criar countArray preenchido com zeros
   ↓
3. Contar quantas vezes cada valor aparece
   ↓
4. Transformar contagens em posições acumuladas
   ↓
5. Criar outputArray vazio
   ↓
6. Construir array ordenado (de trás para frente)
   ↓
7. Retornar array ordenado
