import { useEffect, useState } from "react";
import { getAlunos, createAluno, deleteAluno, updateAluno } from "../services/alunoService";

function useAlunos() {
    const [alunos, setAlunos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function carregaAlunos() {
            try {
                const data = await getAlunos();
                setAlunos(data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        }
        carregaAlunos();
    }, []);
    
 async function adicionarAluno(aluno) {
            const novoAluno = await createAluno(aluno);

            setAlunos((alunosAtuais) => [
                ...alunosAtuais,
                novoAluno
            ]);

            return novoAluno;
    }
    
    async function excluirAluno(id) {

            await deleteAluno(id);
            setAlunos((alunosAtuais) =>
                alunosAtuais.filter((aluno) => aluno.id !== id)
            );
    }

    async function editarAluno(id, aluno) {
            const alunoAtualizado = await updateAluno(id, aluno);
            setAlunos((alunosAtuais) =>
                alunosAtuais.map((alunoAtual)=>
                    alunoAtual.id === id ? alunoAtualizado : alunoAtual
                )
            );
    }

    return {
        alunos,
        loading,
        error,
        adicionarAluno,
        excluirAluno,
        editarAluno
    };

    

}

export default useAlunos;


