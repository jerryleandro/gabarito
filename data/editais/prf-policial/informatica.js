// PRF · Tema: Informática · itens Certo/Errado no estilo Cebraspe
{
const C = ["Certo", "Errado"];
Banco.adicionarQuestoes("prf-policial", "informatica", [
  ["A intranet é uma rede privada de uma organização que utiliza os mesmos protocolos e tecnologias da internet, como o TCP/IP.", C, 0, "A diferença está no acesso restrito, e não na tecnologia.", "Internet e intranet"],
  ["Para que uma intranet funcione, é obrigatório que ela esteja desconectada da internet.", C, 1, "A intranet pode ter acesso à internet; o que a caracteriza é o uso restrito à organização.", "Internet e intranet"],
  ["Extranet é a parte da intranet de uma organização que pode ser acessada por usuários externos autorizados, como parceiros e fornecedores.", C, 0, "Normalmente o acesso é controlado por autenticação.", "Internet e intranet"],
  ["O protocolo HTTPS utiliza criptografia (TLS) para proteger os dados trocados entre o navegador e o servidor.", C, 0, "O cadeado no navegador indica conexão HTTPS.", "Protocolos"],
  ["O protocolo SMTP é usado para o recebimento de mensagens de correio eletrônico pelo cliente, enquanto o POP3 é usado para o envio.", C, 1, "É o contrário: SMTP envia; POP3 e IMAP recebem (o IMAP mantém as mensagens no servidor).", "Correio eletrônico"],
  ["No correio eletrônico, os destinatários incluídos no campo Cco (com cópia oculta) não são vistos pelos demais destinatários.", C, 0, "É a finalidade do Cco.", "Correio eletrônico"],
  ["O DNS é o serviço que traduz nomes de domínio, como gov.br, em endereços IP.", C, 0, "Domain Name System.", "Redes"],
  ["Uma rede LAN cobre grandes áreas geográficas, como países e continentes.", C, 1, "LAN é rede local (um prédio, um campus). Redes de grande alcance são WAN.", "Redes"],
  ["O vírus de computador, em regra, precisa de um arquivo ou programa hospedeiro e da execução desse hospedeiro para se propagar.", C, 0, "É o que o diferencia do worm.", "Segurança"],
  ["O worm é um programa capaz de se propagar automaticamente pelas redes, enviando cópias de si mesmo, sem precisar ser executado pelo usuário.", C, 0, "Explora vulnerabilidades e consome recursos da rede.", "Segurança"],
  ["O ransomware é um código malicioso que torna inacessíveis os dados armazenados, geralmente por criptografia, e exige pagamento de resgate para restabelecer o acesso.", C, 0, "A melhor proteção é o backup atualizado e guardado separadamente.", "Segurança"],
  ["O cavalo de troia é um programa que, além de executar as funções para as quais foi aparentemente projetado, executa outras funções, normalmente maliciosas, sem o conhecimento do usuário.", C, 0, "Definição usada pela Cartilha de Segurança do CERT.br.", "Segurança"],
  ["O phishing é um tipo de vírus que se replica automaticamente nos arquivos do computador.", C, 1, "Phishing é uma fraude de engenharia social: mensagens ou sites falsos tentam obter dados pessoais e financeiros da vítima.", "Segurança"],
  ["O firewall pode ser utilizado para filtrar o tráfego de rede, bloqueando acessos não autorizados de acordo com regras definidas.", C, 0, "Pode ser software ou hardware.", "Segurança"],
  ["Ter um antivírus atualizado dispensa a instalação das atualizações de segurança do sistema operacional.", C, 1, "As atualizações corrigem vulnerabilidades; antivírus e atualizações se complementam.", "Segurança"],
  ["Spyware é um programa projetado para monitorar as atividades de um sistema e enviar as informações coletadas a terceiros.", C, 0, "Keyloggers e screenloggers são tipos de spyware.", "Segurança"],
  ["Na computação em nuvem, o modelo SaaS (software como serviço) oferece aplicações prontas acessadas pela internet, como um serviço de correio eletrônico na web.", C, 0, "IaaS oferece infraestrutura; PaaS, plataforma de desenvolvimento; SaaS, o software pronto.", "Computação em nuvem"],
  ["Na nuvem pública, a infraestrutura é de uso exclusivo de uma única organização.", C, 1, "Isso é nuvem privada. A pública é compartilhada e oferecida ao público em geral por um provedor.", "Computação em nuvem"],
  ["O armazenamento em nuvem permite acessar arquivos de diferentes dispositivos conectados à internet.", C, 0, "Exemplos: OneDrive, Google Drive.", "Computação em nuvem"],
  ["A navegação anônima (privativa) do navegador impede que o provedor de internet e os sites visitados identifiquem o usuário.", C, 1, "Ela apenas não guarda localmente histórico, cookies e dados de formulário após o fechamento da janela.", "Navegadores"],
  ["Cookies são pequenos arquivos gravados no computador pelos sites visitados, usados, por exemplo, para manter preferências e sessões do usuário.", C, 0, "Podem ser apagados nas configurações do navegador.", "Navegadores"],
  ["O endereço IPv4 é composto por 32 bits, enquanto o IPv6 é composto por 128 bits.", C, 0, "O IPv6 surgiu para ampliar o número de endereços.", "Redes"],
  ["Backup incremental copia apenas os arquivos criados ou alterados desde o último backup, seja ele completo ou incremental.", C, 0, "O diferencial copia o que mudou desde o último backup completo.", "Segurança"],
  ["Ferramentas de grupos de discussão e de redes sociais são exemplos de aplicativos associados à internet citados no conteúdo do edital.", C, 0, "O conteúdo inclui navegação, correio eletrônico, grupos de discussão, busca, pesquisa e redes sociais.", "Conteúdo programático"],
  ["A autenticação em dois fatores combina, por exemplo, algo que o usuário sabe (senha) com algo que ele possui (código no celular), aumentando a segurança do acesso.", C, 0, "Reduz o risco caso a senha seja descoberta.", "Segurança"],
]);
}
