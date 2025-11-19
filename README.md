# Conversor de Moedas - Currency Converter

Aplicação moderna de conversão de moedas construída com Next.js 14, React Server Components e TypeScript. Oferece taxas de câmbio em tempo real com modo offline usando cache inteligente.

## Características

- **React Server Components (RSC)**: Renderização do lado do servidor para performance otimizada
- **Taxas em Tempo Real**: Integração com API de taxas de câmbio
- **Modo Offline**: Sistema de cache com fallback automático quando a API não está disponível
- **Interface Moderna**: UI responsiva com Tailwind CSS e modo escuro
- **TypeScript**: Tipo seguro em toda aplicação
- **Moedas Populares**: Suporte para USD, EUR, BRL, GBP, JPY, CAD, AUD, CHF
- **Docker Ready**: Containerização completa com Dockerfile e docker-compose
- **CI/CD**: Pipeline automatizado com GitHub Actions

## Tecnologias

- **Next.js 14**: Framework React com App Router
- **React 18**: Biblioteca UI com Server Components
- **TypeScript**: Tipagem estática
- **Tailwind CSS**: Framework CSS utilitário
- **Exchange Rate API**: Serviço de taxas de câmbio

## Pré-requisitos

- Node.js 18.x ou superior
- npm 9.x ou superior
- Docker (opcional, para containerização)

## Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd currency-converter
```

2. Instale as dependências:
```bash
npm install
# ou use o Makefile
make install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

4. Adicione sua chave da API no arquivo `.env`:
```env
EXCHANGE_RATE_API_KEY=sua_chave_api_aqui
```

Para obter uma chave gratuita, acesse: https://www.exchangerate-api.com/

> **Nota**: A aplicação funcionará mesmo sem chave API, usando taxas em cache/offline.

## Uso

### Desenvolvimento

```bash
npm run dev
# ou
make dev
```

Acesse: http://localhost:3000

### Produção

```bash
npm run build
npm start
# ou
make build
make start
```

### Com Docker

```bash
# Construir imagem
make docker-build

# Executar container
make docker-run

# Ou usar docker-compose
make docker-compose-up
```

## Scripts Disponíveis

```bash
npm run dev          # Servidor de desenvolvimento
npm run build        # Build de produção
npm start            # Servidor de produção
npm run lint         # Executar linter
npm run type-check   # Verificação de tipos TypeScript
```

Ou use o Makefile:

```bash
make help            # Mostrar todos os comandos disponíveis
make install         # Instalar dependências
make dev             # Servidor de desenvolvimento
make build           # Build de produção
make start           # Servidor de produção
make clean           # Limpar build e dependências
make lint            # Executar linter
make type-check      # Verificação de tipos
make docker-build    # Construir imagem Docker
make docker-run      # Executar container Docker
```

## Estrutura do Projeto

```
currency-converter/
├── app/
│   ├── api/
│   │   └── rates/
│   │       └── route.ts        # API route para taxas
│   ├── components/
│   │   └── CurrencyConverter.tsx  # Componente cliente
│   ├── globals.css             # Estilos globais
│   ├── layout.tsx              # Layout raiz
│   └── page.tsx                # Página principal (RSC)
├── lib/
│   └── currency.ts             # Lógica de conversão e cache
├── .github/
│   └── workflows/
│       └── ci.yml              # Pipeline CI/CD
├── Dockerfile                  # Configuração Docker
├── docker-compose.yml          # Orquestração Docker
├── Makefile                    # Comandos make
├── next.config.js              # Configuração Next.js
├── tailwind.config.js          # Configuração Tailwind
├── tsconfig.json               # Configuração TypeScript
├── .env.example                # Exemplo variáveis de ambiente
├── .gitignore                  # Arquivos ignorados pelo Git
├── LICENSE                     # Licença MIT
├── package.json                # Dependências
└── README.md                   # Este arquivo
```

## Funcionalidades

### Conversão de Moedas

- Entrada de valor numérico
- Seleção de moeda de origem e destino
- Cálculo em tempo real
- Troca rápida entre moedas (swap)

### Taxas de Câmbio

- Atualização automática a cada hora
- Botão de atualização manual
- Cache inteligente para modo offline
- Indicador de status (online/offline)

### Interface

- Design responsivo (mobile-first)
- Modo escuro automático
- Animações suaves
- Conversões populares de acesso rápido
- Informações da taxa de câmbio atual

## API

### GET /api/rates

Retorna as taxas de câmbio atuais.

**Query Parameters:**
- `refresh` (opcional): `true` para forçar atualização

**Resposta:**
```json
{
  "base": "USD",
  "rates": {
    "USD": 1,
    "EUR": 0.92,
    "BRL": 5.45,
    "GBP": 0.79,
    "JPY": 144.50,
    "CAD": 1.35,
    "AUD": 1.48,
    "CHF": 0.85
  },
  "timestamp": 1704067200000,
  "cached": false
}
```

## CI/CD

O projeto inclui pipeline automatizado que:

- Executa linter e verificação de tipos
- Constrói a aplicação
- Executa testes
- Constrói e testa imagem Docker
- Roda em múltiplas versões do Node.js (18.x, 20.x)

## Docker

### Dockerfile Multi-stage

- **base**: Configuração base Node.js
- **deps**: Instalação de dependências
- **builder**: Build da aplicação
- **runner**: Imagem final otimizada

### Docker Compose

Inclui configuração com:
- Mapeamento de porta 3000
- Variáveis de ambiente
- Health check
- Restart automático

## Cache e Modo Offline

A aplicação implementa sistema de cache inteligente:

1. **Cache de 1 hora**: Taxas são armazenadas em memória
2. **Fallback automático**: Se API falhar, usa taxas em cache
3. **Taxas offline**: Valores padrão se nenhum cache disponível
4. **Indicador visual**: Mostra status online/offline ao usuário

## Configuração da API

A aplicação usa a Exchange Rate API (gratuita):

1. Crie conta em: https://www.exchangerate-api.com/
2. Obtenha sua chave API gratuita
3. Adicione ao arquivo `.env`:
   ```
   EXCHANGE_RATE_API_KEY=sua_chave_aqui
   ```

**Limites do plano gratuito:**
- 1.500 requisições/mês
- Atualização diária das taxas

## Melhorias Futuras

- [ ] Gráficos históricos de taxas
- [ ] Mais moedas
- [ ] Conversor múltiplo (várias moedas simultaneamente)
- [ ] PWA (Progressive Web App)
- [ ] Testes unitários e E2E
- [ ] Suporte a criptomoedas
- [ ] Calculadora de taxas de transação

## Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## Autor

Desenvolvido com Next.js 14 e React Server Components.

## Suporte

Para suporte, abra uma issue no repositório ou entre em contato.

---

**Nota**: Este é um projeto de demonstração. Para uso em produção, considere adicionar:
- Testes automatizados
- Monitoramento e logging
- Rate limiting
- Backup de dados
- Escalabilidade horizontal
