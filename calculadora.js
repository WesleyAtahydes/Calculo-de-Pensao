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
          '1': 40.60,   // 1 ADL
          '2': 81.20,   // 2 ADL
          '3': 110.20,  // 2 ADL + 1 CHD
          '4': 139.20,  // 2 ADL + 2 CHD
          '5': 121.80,  // 3 ADL
          '6': 150.80,  // 3 ADL + 1 CHD
          '7': 162.40   // 4 ADL
        },
        'MEIA_PENSAO': {
          '1': 109.90,
          '2': 219.80,
          '3': 298.30,
          '4': 376.80,
          '5': 329.70,
          '6': 408.20,
          '7': 439.60
        },
        'PENSAO_COMPLETA': {
          '1': 179.20,
          '2': 358.40,
          '3': 486.40,
          '4': 614.40,
          '5': 537.60,
          '6': 665.60,
          '7': 716.80
        }
      },
      'sem_desconto': {
        'CAFÉ': {
          '1': 58.00,
          '2': 116.00,
          '3': 145.00,
          '4': 174.00,
          '5': 174.00,
          '6': 203.00,
          '7': 232.00
        },
        'MEIA_PENSAO': {
          '1': 157.00,
          '2': 314.00,
          '3': 392.50,
          '4': 471.00,
          '5': 471.00,
          '6': 549.50,
          '7': 628.00
        },
        'PENSAO_COMPLETA': {
          '1': 256.00,
          '2': 512.00,
          '3': 640.00,
          '4': 768.00,
          '5': 764.00,
          '6': 869.00, 
          '7': 1024.00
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