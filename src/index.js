import { basename } from 'node:path';

import lodash from 'lodash';

import { dobro } from './calculos.js';

const numeros = [1, 2, 3, 4, 5];

const resultado = lodash.sum(numeros);

console.log('Arquivo:', basename('/src/index.js'));
console.log('Resultado da soma:', resultado);
console.log('Dobro do resultado:', dobro(resultado));
