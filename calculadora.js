document.getElementById('formPensao').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obter valores do formulário
    const diarias = parseInt(this.diaria.value);
    const hospedes = parseInt(this.hospede.value);
    const refeicao = this.refeicao.value;
    const desconto = this.tipo_contratacao.value === 'com_desconto';
    

    const valores = {
      'com_desconto': {
        'CAFÉ': {
          '1': 47.60,   // 1 ADL
          '2': 95.20,   // 2 ADL
          '3': 129.20,  // 2 ADL + 1 CHD
          '4': 163.20,  // 2 ADL + 2 CHD
          '5': 142.80,  // 3 ADL
          '6': 176.80,  // 3 ADL + 1 CHD
          '7': 190.40   // 4 ADL
        },
        'MEIA_PENSAO': {
          '1': 116.90,
          '2': 233.80,
          '3': 317.30,
          '4': 400.80,
          '5': 350.70,
          '6': 434.20,
          '7': 467.60
        },
        'PENSAO_COMPLETA': {
          '1': 186.20,
          '2': 372.40,
          '3': 505.40,
          '4': 638.40,
          '5': 558.60,
          '6': 691.60,
          '7': 744.80
        }
      },
      'sem_desconto': {
        'CAFÉ': {
          '1': 68.00,
          '2': 136.00,
          '3': 170.00, 
          '4': 204.00,
          '5': 204.00,
          '6': 238.00,
          '7': 275.00
        },
        'MEIA_PENSAO': {
          '1': 167.00,
          '2': 334.00,
          '3': 417.50,
          '4': 501.00,
          '5': 501.00,
          '6': 584.50,
          '7': 668.00
        },
        'PENSAO_COMPLETA': {
          '1': 266.00,
          '2': 532.00,
          '3': 665.00,
          '4': 798.00,
          '5': 798.00,
          '6': 931.00,
          '7': 1064.00
        }
      }
    };
    
    // Determinar qual tabela de preços usar
    const tabelaPrecos = desconto ? valores.com_desconto : valores.sem_desconto;
    
    // Obter o valor base para a combinação selecionada
    const valorDiaria = tabelaPrecos[refeicao][hospedes];
    
    // Calcular valor total (valor da diária × número de diárias)
    const valorTotal = valorDiaria * diarias;
    
    // Exibir resultado
    document.getElementById('resultado').innerHTML = `
      Valor Total: R$ ${valorTotal.toFixed(2).replace('.', ',')}
      <br><small>${desconto ? 'Com 30% de desconto em adultos' : 'Sem desconto'}</small>
    `;
  });