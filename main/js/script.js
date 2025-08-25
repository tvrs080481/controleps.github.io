
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form');
    const listaProdutos = document.getElementById('lista-produtos');
    const totalCustoSpan = document.getElementById('total-custo');
    const totalVendaSpan = document.getElementById('total-venda');
    const lucroTotalSpan = document.getElementById('lucro-total');
    const btnLimpar = document.getElementById('limpar');

    // Criar elemento para mostrar última atualização
    const containerResumo = totalCustoSpan.parentElement; // div.alert.alert-info
    const ultimaAtualizacao = document.createElement('div');
    ultimaAtualizacao.classList.add('text-muted', 'mt-2');
    containerResumo.appendChild(ultimaAtualizacao);

    let totalCusto = 0;
    let totalVenda = 0;

    function formatarDataHora(data) {
        return data.toLocaleString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    }

    // Atualiza os totais e a última atualização
    function atualizarTotais() {
        const lucroTotal = totalVenda - totalCusto;
        totalCustoSpan.textContent = totalCusto.toFixed(2);
        totalVendaSpan.textContent = totalVenda.toFixed(2);
        lucroTotalSpan.textContent = lucroTotal.toFixed(2);

        const agora = new Date();
        ultimaAtualizacao.textContent = `Última atualização: ${formatarDataHora(agora)}`;
    }

    // Adiciona produto na tabela com data/hora
    function adicionarProduto(produto, custo, preco) {
        const lucro = preco - custo;

        const precoClass = preco > custo ? 'text-success' : '';
        const lucroClass = lucro < 0 ? 'text-danger' : 'text-success';

        const agora = new Date();
        const dataHoraFormatada = formatarDataHora(agora);

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${produto}</td>
            <td>R$ ${custo.toFixed(2)}</td>
            <td class="${precoClass}">R$ ${preco.toFixed(2)}</td>
            <td class="${lucroClass}">R$ ${lucro.toFixed(2)}</td>
            <td>${dataHoraFormatada}</td>
            <td><button class="btn btn-sm btn-danger btn-remover">Remover</button></td>
        `;

        listaProdutos.appendChild(tr);

        totalCusto += custo;
        totalVenda += preco;
        atualizarTotais();

        tr.querySelector('.btn-remover').addEventListener('click', () => {
            listaProdutos.removeChild(tr);
            totalCusto -= custo;
            totalVenda -= preco;
            atualizarTotais();
        });
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const produtoInput = document.getElementById('produto');
        const custoInput = document.getElementById('custo');
        const precoInput = document.getElementById('preco');

        const produto = produtoInput.value.trim();
        const custo = parseFloat(custoInput.value);
        const preco = parseFloat(precoInput.value);

        if (produto && !isNaN(custo) && !isNaN(preco)) {
            adicionarProduto(produto, custo, preco);

            produtoInput.value = '';
            custoInput.value = '';
            precoInput.value = '';
            produtoInput.focus();
        }
    });

    btnLimpar.addEventListener('click', () => {
        listaProdutos.innerHTML = '';
        totalCusto = 0;
        totalVenda = 0;
        atualizarTotais();
        ultimaAtualizacao.textContent = '';
    });
});