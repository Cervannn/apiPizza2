import fs from 'node:fs/promises';

async function lerCardapio() {
    console.log('Pizzaria Do Cervan');

    try {

        const conteudo = await fs.readFile('pizzas.txt', 'utf-8');
        console.log('Cardápio de Pizzas:');
        console.log(conteudo);
    } catch (erro) {

        console.error(' Erro ao ler o arquivo:');
    }
}

lerCardapio();