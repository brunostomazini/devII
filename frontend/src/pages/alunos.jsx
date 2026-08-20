import Tabela from "../commons/components/tabela"
import useAlunos from "../hooks/useAluno"

function Alunos() {

    const { alunos, loading, error, adicionarAluno, excluirAluno, editarAluno } = useAlunos();

    if (loading) {
        return <p>Carregando...</p>;
    }

    if (error) {
        return <p>Erro ao carregar alunos.</p>;
    }

    return (
        
        <Tabela 
        alunos={alunos} 
        onAdicionarAluno={adicionarAluno} 
        onExcluirAluno={excluirAluno} 
        editarAluno={editarAluno} />

    );
    
    }
export default Alunos