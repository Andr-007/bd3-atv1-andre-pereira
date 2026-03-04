// criar banco
const dataBase = 'BD3-NoSQL-AtlasMongoDB';
use(dataBase);

// criar coleção
db.createCollection('bd3-nosql-atv1');

// inseri os 10 alunos
db['bd3-nosql-atv1'].insertMany([
  {
    cod_aluno: 1,
    cod_turma: 101,
    nome: "Ana Souza",
    cpf: "12345678901",
    rg: "123456789",
    telefone_aluno: "11999990001",
    telefone_responsavel: "11988880001",
    email: "ana.souza@email.com",
    data_nascimento: new Date("2005-03-15")
  },
  {
    cod_aluno: 2,
    cod_turma: 101,
    nome: "Bruno Lima",
    cpf: "12345678902",
    rg: "123456780",
    telefone_aluno: "11999990002",
    telefone_responsavel: "11988880002",
    email: "bruno.lima@email.com",
    data_nascimento: new Date("2004-07-20")
  },
  {
    cod_aluno: 3,
    cod_turma: 102,
    nome: "Carla Mendes",
    cpf: "12345678903",
    rg: "123456781",
    telefone_aluno: "11999990003",
    telefone_responsavel: "11988880003",
    email: "carla.mendes@email.com",
    data_nascimento: new Date("2005-01-10")
  },
  {
    cod_aluno: 4,
    cod_turma: 102,
    nome: "Daniel Rocha",
    cpf: "12345678904",
    rg: "123456782",
    telefone_aluno: "11999990004",
    telefone_responsavel: "11988880004",
    email: "daniel.rocha@email.com",
    data_nascimento: new Date("2004-11-05")
  },
  {
    cod_aluno: 5,
    cod_turma: 103,
    nome: "Eduarda Silva",
    cpf: "12345678905",
    rg: "123456783",
    telefone_aluno: "11999990005",
    telefone_responsavel: "11988880005",
    email: "eduarda.silva@email.com",
    data_nascimento: new Date("2005-06-18")
  },
  {
    cod_aluno: 6,
    cod_turma: 103,
    nome: "Felipe Santos",
    cpf: "12345678906",
    rg: "123456784",
    telefone_aluno: "11999990006",
    telefone_responsavel: "11988880006",
    email: "felipe.santos@email.com",
    data_nascimento: new Date("2004-09-12")
  },
  {
    cod_aluno: 7,
    cod_turma: 104,
    nome: "Gabriela Alves",
    cpf: "12345678907",
    rg: "123456785",
    telefone_aluno: "11999990007",
    telefone_responsavel: "11988880007",
    email: "gabriela.alves@email.com",
    data_nascimento: new Date("2005-12-01")
  },
  {
    cod_aluno: 8,
    cod_turma: 104,
    nome: "Henrique Costa",
    cpf: "12345678908",
    rg: "123456786",
    telefone_aluno: "11999990008",
    telefone_responsavel: "11988880008",
    email: "henrique.costa@email.com",
    data_nascimento: new Date("2004-04-25")
  },
  {
    cod_aluno: 9,
    cod_turma: 105,
    nome: "Isabela Martins",
    cpf: "12345678909",
    rg: "123456787",
    telefone_aluno: "11999990009",
    telefone_responsavel: "11988880009",
    email: "isabela.martins@email.com",
    data_nascimento: new Date("2005-08-30")
  },
  {
    cod_aluno: 10,
    cod_turma: 105,
    nome: "João Pereira",
    cpf: "12345678910",
    rg: "123456788",
    telefone_aluno: "11999990010",
    telefone_responsavel: "11988880010",
    email: "joao.pereira@email.com",
    data_nascimento: new Date("2004-02-14")
  }
]);