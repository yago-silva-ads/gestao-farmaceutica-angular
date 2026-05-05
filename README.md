# Sistema de Gestão Farmacêutica (CRUD) 💊

Uma aplicação Single Page Application (SPA) desenvolvida para gerenciar o estoque e o registro de medicamentos. Este projeto foca na construção de interfaces reativas e componentizadas.

## 🚀 Funcionalidades

*   **Cadastro:** Inserção de novos medicamentos com validação de dados.
*   **Listagem Dinâmica:** Visualização do inventário atualizado em tempo real.
*   **Edição e Atualização:** Alteração de dosagem, composição e preço com preenchimento automático de formulários.
*   **Exclusão:** Remoção de registros do banco de dados com feedback visual.

## 💻 Tecnologias e Ferramentas

*   **Angular** (Framework Frontend)
*   **TypeScript** (Tipagem estática)
*   **Reactive Forms** (Controle de estado e validação de formulários)
*   **HTML5 / CSS3** (Estruturação e estilização)
*   **JSON Server** (Simulação de API REST)

## 🛠️ Arquitetura e Decisões Técnicas

Durante o desenvolvimento, algumas decisões foram tomadas para garantir a qualidade do código:
*   Uso de **Standalone Components** para modernizar a estrutura do Angular.
*   Implementação do `ChangeDetectorRef` para garantir atualizações síncronas na interface ao realizar requisições assíncronas.
*   Isolamento das chamadas de API em serviços injetáveis (`Services`), mantendo os componentes focados apenas na visualização (Separation of Concerns).

## 📸 Demonstração

*(DICA: Tire um print da sua tela de listagem e da tela de cadastro, salve as imagens na pasta do projeto e arraste-as para cá no GitHub para exibir as fotos da aplicação funcionando)*

## 👨‍💻 Sobre o Autor

Sou um estudante de Análise e Desenvolvimento de Sistemas (ADS) e pesquisador com foco em Qualidade de Software e Testes. Atualmente construindo soluções escaláveis com Angular, Java e bancos de dados relacionais.

*   **LinkedIn:** www.linkedin.com/in/yago-santos-silva-aa3233245
