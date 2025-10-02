function obterNomeBanco(bancoExtrato) {

    switch (bancoExtrato) {
        case 'pag-bank':
            return 'PagBank';
        case 'nubank':
            return 'Nubank';
        case 'inter':
            return 'Inter';
        case 'mercado-pago':
            return 'Mercado pago';
        case 'banco-do-brasil':
            return 'Banco do Brasil';
        case 'caixa-economica-federal':
            return 'Caixa Econômica Federal';
        case 'santander':
            return 'Santander';
        default:
            return 'Banco Desconhecido';
    }

}