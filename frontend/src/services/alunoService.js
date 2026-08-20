const BASE_URL = "/api/alunos";

function getCSRFToken() {
    const name = "csrftoken=";
    const cookies = document.cookie.split(";");

    for (let cookie of cookies) {
        cookie = cookie.trim();

        if (cookie.startsWith(name)) {
            return decodeURIComponent(cookie.substring(name.length));
        }
    }

    return null;
}

export async function getAlunos() {
    const response = await fetch(`${BASE_URL}/list/`);

    if (!response.ok) {
        throw new Error("Erro ao buscar alunos");
    }

    return await response.json();
}

export async function createAluno(aluno) {
    const response = await fetch(`${BASE_URL}/create/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": getCSRFToken(),
        },
        body: JSON.stringify(aluno),
    });

    if (!response.ok) {
        const errorData = await response.json();

        const mensagem =
            errorData.matricula?.[0] ||
            errorData.email?.[0] ||
            errorData.data_nascimento?.[0] ||
            "Erro ao criar aluno";

        throw new Error(mensagem);
    }

    return await response.json();
}

export async function deleteAluno(id) {
    const response = await fetch(`${BASE_URL}/delete/${id}/`, {
        method: "DELETE",
        headers: {
            "X-CSRFToken": getCSRFToken(),
        }
    });

    if (!response.ok) {
        throw new Error("Erro ao excluir aluno");
    }
}

export async function updateAluno(id, aluno) {
    const response = await fetch(`${BASE_URL}/update/${id}/`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": getCSRFToken(),
        },
        body: JSON.stringify(aluno),
    });

    if (!response.ok) {
        const errorData = await response.json();

        const mensagem =
            errorData.matricula?.[0] ||
            errorData.email?.[0] ||
            errorData.data_nascimento?.[0] ||
            "Erro ao atualizar aluno";

        throw new Error(mensagem);
    }

    return await response.json();
}