import {useState} from "react";
import Modal from "./modal";
import FormAluno from "../forms/FormAluno";

function Tabela({alunos, onAdicionarAluno, onExcluirAluno, editarAluno}) {
    const [modalAberto, setModalAberto] = useState(false);
    const [alunoParaExcluir, setAlunoParaExcluir] = useState(null);
    const [alunoParaEditar, setAlunoParaEditar] = useState(null);

    async function handleAdicionarAluno(aluno) {
        await onAdicionarAluno(aluno);
        setModalAberto(false);
    }
    
    async function handleExcluirAluno() {
        await onExcluirAluno(alunoParaExcluir.id);
        setAlunoParaExcluir(null);

    }

    async function handleEditarAluno(aluno) {
        await editarAluno(alunoParaEditar.id, aluno);
        setAlunoParaEditar(null);
    }

    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>nome</th>
                        <th>idade</th>
                        <th>email</th>
                        <th>matricula</th>
                        <th>ações</th>
                    </tr>
                </thead>
                <tbody>
                    {alunos.map((aluno) => (
                        <tr key={aluno.id}>
                            <td>{aluno.id}</td>
                            <td>{aluno.nome}</td>
                            <td>{aluno.idade}</td>
                            <td>{aluno.email}</td>
                            <td>{aluno.matricula}</td>
                            <td>
                                <button onClick={() => setAlunoParaEditar(aluno)}>
                                    Editar
                                    </button>
                                <button onClick={() => setAlunoParaExcluir(aluno)}>
                                    Excluir
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
              <button onClick={() => setModalAberto(true)}>
                Adicionar aluno
            </button>

            {modalAberto && (
                <Modal
                    onClose={() => setModalAberto(false)}
                >
                    <h2>Adicionar aluno</h2>

                    <FormAluno onSubmit={handleAdicionarAluno} />
                </Modal>
            )}

            {alunoParaExcluir && (
                <Modal onClose={() => setAlunoParaExcluir(null)}>
                    <h2>Excluir aluno</h2>

                    <p>
                        Tem certeza que deseja excluir{" "}
                        <strong>{alunoParaExcluir.nome}</strong>?
                    </p>

                    <button onClick={() => setAlunoParaExcluir(null)}>
                        Cancelar
                    </button>

                    <button onClick={handleExcluirAluno}>
                        Excluir
                    </button>
                </Modal>
            )}

            {alunoParaEditar && (
                <Modal
                    onClose={() => setAlunoParaEditar(null)}
                >
                    <h2>Editar aluno</h2>

                    <FormAluno
                        aluno={alunoParaEditar}
                        onSubmit={handleEditarAluno}
                    />
                </Modal>
            )}

        </div>
    );
}
export default Tabela