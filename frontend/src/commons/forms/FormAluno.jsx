import { useState } from "react";

function FormAluno({ onSubmit, aluno }) {
    const [erro, setErro] = useState("");
    const [nome, setNome] = useState(aluno?.nome ?? "");
    const [email, setEmail] = useState(aluno?.email ?? "");
    const [dataNascimento, setDataNascimento] = useState(
        aluno?.data_nascimento ?? ""
    );
    const [matricula, setMatricula] = useState(
        aluno?.matricula ?? ""
    );

    async function handleSubmit(event) {
        event.preventDefault();

        const alunoData = {
            nome,
            email,
            data_nascimento: dataNascimento,
            matricula
        };
        
        try{
            await onSubmit(alunoData);
        } catch (error) {
            setErro(error.message);
        }
        
    }

    return (
        <form onSubmit={handleSubmit}>
            {erro && (
                <div className="form-error">
                    {erro}
                </div>
            )}
            <div>
                <label>Nome:</label>
                <input
                    type="text"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                />
            </div>

            <div>
                <label>Email:</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div>
                <label>Data de Nascimento:</label>
                <input
                    type="date"
                    value={dataNascimento}
                    onChange={(e) => setDataNascimento(e.target.value)}
                />
            </div>

            <div>
                <label>Matrícula:</label>
                <input
                    type="text"
                    value={matricula}
                    onChange={(e) => setMatricula(e.target.value)}
                />
            </div>

            <div>
                <button type="submit">
                    {aluno ? "Salvar alterações" : "Adicionar Aluno"}
                </button>
            </div>
        </form>
    );
}

export default FormAluno;