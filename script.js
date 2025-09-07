class CourseCalculator {
    constructor() {
        this.courses = {
            livres: [
                { name: "Análise de Riscos", hours: 4 },
                { name: "Aplicação de Estudos de Risco para Industria Naval e Offshore", hours: 8 },
                { name: "Atmosfera Explosiva", hours: 8 },
                { name: "Materiais Perigosos (Dangerous Goods By Air And By Sea)", hours: 8 },
                { name: "F-Gás Segurança com Fluidos Refrigerantes", hours: 8 },
                { name: "Introdução a ISO 9001", hours: 4 },
                { name: "Introdução a ISO 14001", hours: 4 },
                { name: "Introdução a ISO 45001", hours: 4 },
                { name: "ISM Code - Código Internacional de Gerenciamento de Segurança", hours: 4 },
                { name: "Legislação Marítima e de SMS Aplicadas ao Ambiente Offshore", hours: 4 },
                { name: "Legislação de SMS Aplicadas às FPSOS, Navios e Embarcações em Geral", hours: 4 },
                { name: "Proteção das Mãos", hours: 8 },
                { name: "Resposta a Emergência de Derramamento de Óleo (PEI/SOPEP)", hours: 4 },
                { name: "Treinamento Básico de Segurança Contra H2S", hours: 8 },
                { name: "Formação de auditores", hours: 8 },
                { name: "Levantamento a avaliação de perigos/riscos e aspectos/impactos", hours: 6 }
            ],
            capacitacao: [
                { name: "Gestão de Não Conformidades", hours: 8 },
                { name: "Gestão de Segurança – ANP SGSO", hours: 8 },
                { name: "PCA Programa de Conservação Auditiva", hours: 8 },
                { name: "Permissão de trabalho (PT)", hours: 4 },
                { name: "PPR Programa de Proteção Respiratória", hours: 8 },
                { name: "Prevenção e Combate a Princípios de Incêndio", hours: 4 },
                { name: "Programas Brasileiros de Saúde e Segurança Ocupacional", hours: 4 },
                { name: "Sistema de Gerenciamento de Segurança Ocupacional", hours: 4 },
                { name: "Técnicas de Percepção de Perigos e Riscos – TPR", hours: 4 },
                { name: "Gestão de Não Conformidades", hours: 16 },
                { name: "Gestão de Informação Documentada", hours: 6 },
                { name: "Gestão de QSMS baseada em Processos", hours: 8 },
                { name: "Indicadores de desempenho e dashboards", hours: 6 },
                { name: "Treinamento em Liderança", hours: 8 }
            ],
            normativos: [
                { name: "NR 6 – Treinamento de EPI - Uso Adequado, Guarda e Conservação", hours: 4 },
                { name: "NR 10 – Curso Básico de Segurança em Instalações e Serviços com Eletricidade", hours: 40 },
                { name: "NR 10 – Curso Complementar de Segurança em Instalações e Serviços com Eletricidade – SEP", hours: 40 },
                { name: "NR 11/NR 34.10 – Curso Básico de Segurança em Operações de Movimentação de Carga", hours: 20 },
                { name: "NR 11/NR 34.10 – Curso Complementar para Operadores de Equipamento de Guindar", hours: 20 },
                { name: "NR 11/NR 34.10 – Curso Complementar para Operadores de Empilhadeira", hours: 20 },
                { name: "NR 11/NR 34.10 – Curso Complementar para Operadores de Ponte Rolante", hours: 20 },
                { name: "NR 12 – Capacitação para Operação Segura de Máquinas e Equipamentos", hours: 8 },
                { name: "NR 17 – Ergonomia", hours: 2 },
                { name: "NR 20 – Líquidos Inflamáveis e Combustíveis – Intermediário Classe I", hours: 12 },
                { name: "NR 20 – Líquidos Inflamáveis e Combustíveis – Intermediário Classe I – Reciclagem", hours: 4 },
                { name: "NR 20 – Líquidos Inflamáveis e Combustíveis – Avançado I", hours: 20 },
                { name: "NR 20 – Líquidos Inflamáveis e Combustíveis – Avançado I – Reciclagem", hours: 4 },
                { name: "NR 20 – Líquidos Inflamáveis e Combustíveis – Avançado II", hours: 32 },
                { name: "NR 20 – Líquidos Inflamáveis e Combustíveis – Avançado II – Reciclagem", hours: 4 },
                { name: "NR 26 - Sinalização de Segurança", hours: 4 },
                { name: "NR 30 – Capacitação e Treinamento Inicial", hours: 4 },
                { name: "NR 33 – Capacitação dos Trabalhadores Autorizados e Vigias de Espaço Confinado", hours: 16 },
                { name: "NR 33 – Capacitação dos Trabalhadores Autorizados e Vigias de Espaço Confinado – Reciclagem", hours: 8 },
                { name: "NR 33 – Capacitação de Supervisor de Entrada de Espaço Confinado", hours: 40 },
                { name: "NR 33 – Capacitação de Supervisor de Entrada de Espaço Confinado – Reciclagem", hours: 8 },
                { name: "NR 33/35 – Resgate Técnico Industrial em Altura e/ou em Espaço Confinado", hours: 40 },
                { name: "NR 34 – Interpretação da Norma", hours: 8 },
                { name: "NR 34.3 – Capacitação e Treinamento Admissional / Periódico", hours: 6 },
                { name: "NR 34.3 – Capacitação e Treinamento Admissional / Periódico – Reciclagem", hours: 4 },
                { name: "NR 34.5 – Curso Básico de Segurança para Trabalhos a Quente – Módulo Geral", hours: 4 },
                { name: "NR 34.5 – Curso Básico de Segurança para Trabalhos a Quente – Módulo Específico para Atividades com Solda", hours: 4 },
                { name: "NR 34.5 – Curso Básico de Segurança para Trabalhos a Quente – Módulo Específico para Atividades com Maçarico", hours: 4 },
                { name: "NR 34.5 – Curso Básico de Segurança para Trabalhos a Quente – Módulo Específico para Atividades com Máquinas Portáteis Rotativas", hours: 4 },
                { name: "NR 34.5 – Curso Básico de Segurança para Trabalhos a Quente – Módulo Específico para Atividades de Tratamento Mecânico", hours: 4 },
                { name: "NR 34.5 – Curso Básico para Observador de Trabalhos a Quente", hours: 8 },
                { name: "NR 34.9 – Treinamento para Atividades de Pintura", hours: 4 },
                { name: "NR 35/NR 34.6 – Capacitação para Trabalho em Altura", hours: 8 },
                { name: "NR 35 – Salvamento e Resgate em Trabalho em Altura", hours: 16 },
                { name: "NR 37 - Primeiro Embarque", hours: 6 },
                { name: "NR 37 - Treinamento Básico", hours: 4 },
                { name: "NR 37 - Treinamento Avançado", hours: 8 },
                { name: "NR 37 - Complementar de Alta Tensão", hours: 16 },
                { name: "NR-37 - Básico de Segurança em Operações de Movimentação de Carga e Transporte de Pessoas", hours: 20 }
            ]
        };

        this.initializeElements();
        this.attachEventListeners();
    }

    initializeElements() {
        this.categoriaSelect = document.getElementById('categoria');
        this.cursoSelect = document.getElementById('curso');
        this.idiomaSelect = document.getElementById('idioma');
        this.valorHoraInput = document.getElementById('valorHora');
        this.valorTotalDisplay = document.getElementById('valorTotal');
        this.cursoInfoDisplay = document.getElementById('cursoInfo');
    }

    attachEventListeners() {
        this.categoriaSelect.addEventListener('change', () => this.onCategoriaChange());
        this.cursoSelect.addEventListener('change', () => this.calculateValue());
        this.idiomaSelect.addEventListener('change', () => this.calculateValue());
        this.valorHoraInput.addEventListener('input', () => this.calculateValue());
    }

    onCategoriaChange() {
        const categoria = this.categoriaSelect.value;
        const cursoSelect = this.cursoSelect;
        
        cursoSelect.innerHTML = '<option value="">Selecione um curso</option>';
        
        if (categoria && this.courses[categoria]) {
            cursoSelect.disabled = false;
            this.courses[categoria].forEach((course, index) => {
                const option = document.createElement('option');
                option.value = index;
                option.textContent = course.name;
                cursoSelect.appendChild(option);
            });
        } else {
            cursoSelect.disabled = true;
            cursoSelect.innerHTML = '<option value="">Selecione primeiro uma categoria</option>';
        }
        
        this.calculateValue();
    }

    calculateValue() {
        const categoria = this.categoriaSelect.value;
        const cursoIndex = this.cursoSelect.value;
        const idioma = this.idiomaSelect.value;
        const valorHora = parseFloat(this.valorHoraInput.value) || 0;

        if (!categoria || cursoIndex === '' || !this.courses[categoria] || !this.courses[categoria][cursoIndex]) {
            this.valorTotalDisplay.textContent = 'R$ 0,00';
            this.cursoInfoDisplay.innerHTML = '<span class="carga-horaria">Carga horária: -</span>';
            return;
        }

        const course = this.courses[categoria][cursoIndex];
        let valorTotal = valorHora * course.hours;

        // Apply 30% increase for English
        if (idioma === 'ingles') {
            valorTotal *= 1.3;
        }

        this.valorTotalDisplay.textContent = this.formatCurrency(valorTotal);
        this.cursoInfoDisplay.innerHTML = `<span class="carga-horaria">Carga horária: ${course.hours}h</span>`;
    }

    formatCurrency(value) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    }

}

// Initialize the application
const app = new CourseCalculator();

