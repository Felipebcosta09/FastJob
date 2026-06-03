// ======================================
// JOBFAST - AUTENTICAÇÃO
// ======================================

// Aguarda o carregamento da página
document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // CADASTRO
    // ======================================

    const cadastroForm =
        document.getElementById("cadastroForm");

    if (cadastroForm) {

        cadastroForm.addEventListener("submit", (e) => {

            e.preventDefault();

            // Captura dados
            const nome =
                document.getElementById("nome").value.trim();

            const idade =
                document.getElementById("idade").value.trim();

            const cpf =
                document.getElementById("cpf").value.trim();

            const email =
                document
                    .getElementById("email")
                    .value
                    .trim()
                    .toLowerCase();

            const celular =
                document.getElementById("celular").value.trim();

            const localidade =
                document.getElementById("localidade").value.trim();

            const senha =
                document.getElementById("senhaCadastro").value;

            const confirmarSenha =
                document.getElementById("confirmarSenha").value;

            // Verifica senhas
            if (senha !== confirmarSenha) {

                alert("As senhas não coincidem.");

                return;
            }

            // Busca usuários existentes
            const usuarios =
                JSON.parse(
                    localStorage.getItem("usuarios")
                ) || [];

            // CPF duplicado
            const cpfExiste =
                usuarios.find(
                    usuario => usuario.cpf === cpf
                );

            if (cpfExiste) {

                alert("CPF já cadastrado.");

                return;
            }

            // Email duplicado
            const emailExiste =
                usuarios.find(
                    usuario => usuario.email === email
                );

            if (emailExiste) {

                alert("E-mail já cadastrado.");

                return;
            }

            // Cria usuário
            const novoUsuario = {

                id: Date.now(),

                nome,
                idade,
                cpf,
                email,
                celular,
                localidade,

                senha,

                foto: "",

                sobre: "",

                notaMedia: 0,

                trabalhosConcluidos: 0,

                dataCadastro:
                    new Date().toLocaleDateString()

            };

            // Salva usuário
            usuarios.push(novoUsuario);

            localStorage.setItem(
                "usuarios",
                JSON.stringify(usuarios)
            );

            alert("Cadastro realizado com sucesso!");

            window.location.href = "index.html";

        });

    }

    // ======================================
    // LOGIN
    // ======================================

    const loginForm =
        document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", (e) => {

            e.preventDefault();

            const login =
                document
                    .getElementById("login")
                    .value
                    .trim()
                    .toLowerCase();

            const senha =
                document
                    .getElementById("senha")
                    .value;

            const usuarios =
                JSON.parse(
                    localStorage.getItem("usuarios")
                ) || [];

            // Procura usuário
            const usuarioEncontrado =
                usuarios.find(usuario =>

                    (
                        usuario.email.toLowerCase() === login
                        ||
                        usuario.cpf === login
                    )

                    &&

                    usuario.senha === senha

                );

            if (!usuarioEncontrado) {

                alert("CPF/E-mail ou senha inválidos.");

                return;
            }

            // Salva sessão
            localStorage.setItem(
                "usuarioLogado",
                JSON.stringify(usuarioEncontrado)
            );

            // Redireciona
            window.location.href = "home.html";

        });

    }

});


// ======================================
// LOGOUT
// ======================================

function logout() {

    localStorage.removeItem(
        "usuarioLogado"
    );

    window.location.href =
        "index.html";

}