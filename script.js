document.addEventListener("DOMContentLoaded", function () {

    let usuarios = [];
    let editandoIndex = null;

    // SALVAR
    document.getElementById("btnSalvar").addEventListener("click", function () {
        let codigo = document.getElementById("codigo").value;
        let nome = document.getElementById("nome").value;
        let email = document.getElementById("email").value;
        let idade = Number(document.getElementById("idade").value);

        // VALIDAÇÕES
        if (codigo === "" || nome === "" || email === "" || idade === "") {
            alert("Preencha todos os campos!");
            return;
        }

        // EMAIL
        if (!email.includes("@") || !email.includes(".")) {
            alert("Digite um email válido!");
            return;
        }

        // IDADE
        if (idade < 14) {
            alert("Idade mínima é 14 anos!");
            return;
        }

        let usuario = {
            codigo: codigo,
            nome: nome,
            email: email,
            idade: idade,
            dataCadastro: new Date()
        };

        // CREATE ou UPDATE
        if (editandoIndex === null) {

            usuarios.push(usuario);
        } else {
            usuarios[editandoIndex] = usuario;
            editandoIndex = null;
        }
        limparCampos();
        listar(usuarios);
    });


    // BUSCAR
    document.getElementById("btnBuscar").addEventListener("click", function () {
        let busca = document.getElementById("busca").value.toLowerCase();
        let filtrados = usuarios.filter(function (usuario) {
            return (
                usuario.nome.toLowerCase().includes(busca) ||
                usuario.email.toLowerCase().includes(busca) ||
                usuario.codigo.toLowerCase().includes(busca)
            );

        });
        listar(filtrados);
    });

    // ORDENAR A-Z
    document.getElementById("btnAZ").addEventListener("click", function () {
        usuarios.sort(function (a, b) {
            return a.nome.localeCompare(b.nome);
        });
        listar(usuarios);

    });


    // MAIS RECENTE
    document.getElementById("btnRecente").addEventListener("click", function () {
        usuarios.sort(function (a, b) {
            return b.dataCadastro - a.dataCadastro;
        });
        listar(usuarios);
    });


    // MAIS ANTIGO
    document.getElementById("btnAntigo").addEventListener("click", function () {

        usuarios.sort(function (a, b) {
            return a.dataCadastro - b.dataCadastro;
        });
        listar(usuarios);
    });

    // LISTAR
    function listar(listaUsuarios) {
        let lista = document.getElementById("lista");
        lista.innerHTML = "";
        listaUsuarios.forEach(function (usuario, index) {
            lista.innerHTML += `
                <li>
                    <strong>${usuario.codigo}</strong> -
                    ${usuario.nome} -
                    ${usuario.email} -
                    ${usuario.idade} anos
                    <button class="btnEditar" data-index="${index}">
                        Editar
                    </button>
                    <button class="btnRemover" data-index="${index}">
                        Remover
                    </button>
                </li>
            `;
        });
        adicionarEventos();
    }

    // EVENTOS DOS BOTÕES
    function adicionarEventos() {
        let botoesEditar = document.querySelectorAll(".btnEditar");
        botoesEditar.forEach(function (botao) {
            botao.addEventListener("click", function () {
                let index = this.getAttribute("data-index");
                editar(index);
            });
        });

        let botoesRemover = document.querySelectorAll(".btnRemover");
        botoesRemover.forEach(function (botao) {
            botao.addEventListener("click", function () {
                let index = this.getAttribute("data-index");
                remover(index);
            });
        });

    }

    // EDITAR
    function editar(index) {
        let usuario = usuarios[index];
        document.getElementById("codigo").value = usuario.codigo;
        document.getElementById("nome").value = usuario.nome;
        document.getElementById("email").value = usuario.email;
        document.getElementById("idade").value = usuario.idade;
        editandoIndex = index;
    }

    // REMOVER
    function remover(index) {
        usuarios.splice(index, 1);
        listar(usuarios);

    }

    // LIMPAR
    function limparCampos() {
        document.getElementById("codigo").value = "";
        document.getElementById("nome").value = "";
        document.getElementById("email").value = "";
        document.getElementById("idade").value = "";
    }
    listar(usuarios);

});