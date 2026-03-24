const lista_paciente = document.getElementById("main_container_pacientes").querySelector("tbody");
const lista_medico = document.getElementById("main_container_medicos").querySelector("tbody");
const modal_consultas = document.getElementById("modal-lista");
const modal_editar = document.getElementById("tabela-editar");

pacientes_dados = [];
medicos_dados = [];
consultas_dados = [];
especialidades_dados = [];
listaMedicos = [];

function listar(id) {
    fecharModais();
    dropdowner(id);
}

function salvar_edicao() {
    const id = Number(document.getElementById("modal_editar").dataset.id);

    const nome = document.getElementById("editar_nome").value;
    const data = document.getElementById("editar_data").value;

    const body = {
        nome: nome,
        dataNascimento: data
    };

    fetch("https://ifsp.ddns.net/webservices/clinicaMedica/pacientes/" + id, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })
    .then(res => res.json())
    .then(dado => {
        add_paciente_lista(pacientes_dados);

         fetch("https://ifsp.ddns.net/webservices/clinicaMedica/pacientes", options)
             .then(resposta => {
             if (!resposta.ok) {
                 throw new Error("Houve algum erro");
             }
                 return resposta.json();
             })
             .then(dados_p => {
                add_paciente_lista(dados_p)
                pacientes_dados = dados_p
             })
             .catch(erro => {
                 console.error("Erro encontrado: ", erro);
             });
    })
    .catch(err => console.error(err));
}

function salvar_edicao_medico() {

    const id = Number(document.getElementById("modal_editar_medico").dataset.id);

    const nome = document.getElementById("editar_medico_nome").value;
    const idEspecialidade = Number(document.getElementById("editar_medico_especialidade").value);

    const body = {
        nome: nome,
        idEspecialidade: idEspecialidade
    };

    fetch("https://ifsp.ddns.net/webservices/clinicaMedica/medicos/" + id, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })
    .then(res => {
        if (!res.ok) {
            throw new Error("Erro ao salvar edição");
        }
        return res.json();
    })
    .then(() => {

        return fetch("https://ifsp.ddns.net/webservices/clinicaMedica/medicos");
    })
    .then(res => res.json())
    .then(medicos => {
        medicos_dados = medicos;
        add_medico_lista(medicos_dados, especialidades_dados);
        fecharModais();
    })
    .catch(err => console.error(err));
}

function fecharModais() {
    document.querySelectorAll(".modal").forEach(modal => {
        modal.classList.remove("show");
    })
    document.querySelectorAll(".container").forEach(modal => {
        modal.classList.remove("show");
    })
}

function dropdowner(id) {
    let elemento = document.getElementById(id);
    elemento.classList.toggle("show");

    if(id == "modal_cadastrar_consulta" && elemento.classList.contains("show")){

        
        let sel_med = document.getElementById("Select_Medico");
        let sel_pac = document.getElementById("Select_Paciente");

        while(sel_med.childElementCount > 0){ sel_med.removeChild(sel_med.firstChild); }
        while(sel_pac.childElementCount > 0){ sel_pac.removeChild(sel_pac.firstChild); }

        fetch("https://ifsp.ddns.net/webservices/clinicaMedica/pacientes", options)
        .then(resposta => {
        if (!resposta.ok) {
            throw new Error("Houve algum erro");
        }
            return resposta.json();
        })
        .then(dados_p => {
            pacientes_dados = dados_p

            for(dado of pacientes_dados){

            let op = document.createElement("option");
            op.value = dado.id;
            op.innerHTML = dado.nome;

            sel_pac.appendChild(op);
        }
        })
        .catch(erro => {
            console.error("Erro encontrado: ", erro);
        });


        fetch("https://ifsp.ddns.net/webservices/clinicaMedica/medicos", options)
        .then(resposta => {
        if (!resposta.ok) {
            throw new Error("Houve algum erro");
        }
            return resposta.json();
        })
        .then(dados_m => {
            medicos_dados = dados_m

            for(dado of medicos_dados){

            let op = document.createElement("option");
            op.value = dado.id;
            op.innerHTML = dado.nome;

            sel_med.appendChild(op);
        }
        })
        .catch(erro => {
            console.error("Erro encontrado: ", erro);
        });
    
    }
}

function filtrarMedicos() {
    let filtro = document.getElementById("Filtro_Especialidade_Th").value;

    if (filtro === "todas") {
        add_medico_lista(medicos_dados, especialidades_dados);
        return;
    }

    let idEsp = Number(filtro);

    let filtrados = medicos_dados.filter(m => m.idEspecialidade === idEsp);

    add_medico_lista(filtrados, especialidades_dados);
}

function consulta_pac_fun(e) {
    var amount = e.currentTarget.value; 

    while (modal_consultas.childElementCount > 0) {modal_consultas.removeChild(modal_consultas.firstChild);}

    let options = { method: "GET" };

    fetch("https://ifsp.ddns.net/webservices/clinicaMedica/consultas", options)
        .then(res => {
            if (!res.ok) {
                throw new Error("Erro ao carregar consultas");
            }
            return res.json();
        })
        .then(dados => {

            consultas_dados = dados;

            for (let dado of consultas_dados) {

                if (dado.idPaciente == amount) {

                    tr_new = document.createElement('tr');

                    let nomeMedico = "";
                    for (let m of medicos_dados) {
                        if (m.id == dado.idMedico) {
                            nomeMedico = m.nome;
                            break;
                        }
                    }

                    td_med = document.createElement('td');
                    td_med.classList = "medico";
                    td_med.innerHTML = nomeMedico;

                    let nomePaciente = "";
                    for (let p of pacientes_dados) {
                        if (p.id == dado.idPaciente) {
                            nomePaciente = p.nome;
                            break;
                        }
                    }

                    td_pac = document.createElement('td');
                    td_pac.classList = "paciente";
                    td_pac.innerHTML = nomePaciente;

                    td_data = document.createElement('td');
                    td_data.classList = "data";
                    td_data.innerHTML = dado.data;

                    deletar = document.createElement('button');
                    span_d = document.createElement('span');

                    deletar.classList.add("button", "is-danger");

                    span_d_icon = document.createElement('span');
                    span_d_icon.classList.add("icon");

                    ic = document.createElement('i');
                    ic.classList.add("far", "fa-trash-alt");
                    ic.innerHTML = "🗑";

                    span_d_icon.appendChild(ic);
                    span_d.appendChild(span_d_icon);
                    span_d.innerHTML += "Deletar";

                    deletar.appendChild(span_d);
                    deletar.value = dado.id;
                    deletar.addEventListener("click", deletar_con_fun);

                    tr_new.appendChild(td_med);
                    tr_new.appendChild(td_pac);
                    tr_new.appendChild(td_data);
                    tr_new.appendChild(deletar);

                    modal_consultas.appendChild(tr_new);
                }
            }

            document.getElementById("modal-consulta").classList.toggle("show");
        })
        .catch(erro => {
            console.error("Erro encontrado: ", erro);
        });
}

function consulta_medico_fun(e) {
    var amount = e.currentTarget.value;

    while (modal_consultas.childElementCount > 0) {
        modal_consultas.removeChild(modal_consultas.firstChild);
    }

    let options = { method: "GET" };

    fetch("https://ifsp.ddns.net/webservices/clinicaMedica/consultas", options)
        .then(res => {
            if (!res.ok) throw new Error("Erro ao carregar consultas");
            return res.json();
        })
        .then(dados => {

            consultas_dados = dados;

            for (let dado of consultas_dados) {

                if (dado.idMedico == amount) {

                    let tr_new = document.createElement('tr');

                    let nomeMedico = "";
                    for (let m of medicos_dados) {
                        if (m.id == dado.idMedico) {
                            nomeMedico = m.nome;
                            break;
                        }
                    }

                    let td_med = document.createElement('td');
                    td_med.classList = "medico";
                    td_med.innerHTML = nomeMedico;

                    let nomePaciente = "";
                    for (let p of pacientes_dados) {
                        if (p.id == dado.idPaciente) {
                            nomePaciente = p.nome;
                            break;
                        }
                    }

                    let td_pac = document.createElement('td');
                    td_pac.classList = "paciente";
                    td_pac.innerHTML = nomePaciente;

                    let td_data = document.createElement('td');
                    td_data.classList = "data";
                    td_data.innerHTML = dado.data;

                    let deletar = document.createElement('button');
                    let span_d = document.createElement('span');
                    deletar.classList.add("button", "is-danger");

                    let span_d_icon = document.createElement('span');
                    span_d_icon.classList.add("icon");

                    let ic = document.createElement('i');
                    ic.classList.add("far", "fa-trash-alt");
                    ic.innerHTML = "🗑";

                    span_d_icon.appendChild(ic);
                    span_d.appendChild(span_d_icon);
                    span_d.innerHTML += "Deletar";

                    deletar.appendChild(span_d);
                    deletar.value = dado.id;
                    deletar.addEventListener("click", deletar_con_fun);

                    tr_new.appendChild(td_med);
                    tr_new.appendChild(td_pac);
                    tr_new.appendChild(td_data);
                    tr_new.appendChild(deletar);

                    modal_consultas.appendChild(tr_new);
                }
            }

            document.getElementById("modal-consulta").classList.toggle("show");
        })
        .catch(erro => {
            console.error("Erro encontrado: ", erro);
        });
}

function editar_pac_fun(e) {
    const id = Number(e.currentTarget.value);  
    const paciente = pacientes_dados.find(p => p.id === id);

    if (!paciente) {
        console.error("Paciente não encontrado");
        return;
    }

    document.getElementById("editar_nome").value = paciente.nome;
    document.getElementById("editar_data").value = paciente.dataNascimento;

    document.getElementById("modal_editar").dataset.id = id;

    dropdowner("modal_editar");
}

function editar_medico_fun(e) {
    const id = Number(e.currentTarget.value);
    const medico = medicos_dados.find(m => m.id === id);

    if (!medico) {
        console.error("Médico não encontrado");
        return;
    }

    document.getElementById("editar_medico_nome").value = medico.nome;
    document.getElementById("editar_medico_especialidade").value = medico.idEspecialidade;

    document.getElementById("modal_editar_medico").dataset.id = id;

    dropdowner("modal_editar_medico");
}

function deletar_pac_fun(e) {
    var amount = e.currentTarget.value;

    let options = {
        method: "DELETE"
    }

    fetch("https://ifsp.ddns.net/webservices/clinicaMedica/pacientes/" + amount, options)
    .then(resposta => {
        if(!resposta.ok){
            throw new Error("Erro ao deletar");
        }
        return resposta.json();
    })
    .then(dados => {
        let linha = this.parentElement.parentElement.parentElement;
        linha.remove();
    })
    .catch(erro => {
        console.error("Erro encontrado: ", erro);
    });
}

function deletar_con_fun(e) {
    var amount = e.currentTarget.value;

    let options = {
        method: "DELETE"
    }

    fetch("https://ifsp.ddns.net/webservices/clinicaMedica/consultas/" + amount, options)
    .then(resposta => {
        if(!resposta.ok){
            throw new Error("Erro ao deletar");
        }
        return resposta.json();
    })
    .then(dados => {
        let linha = this.parentElement;
        linha.remove();
    })
    .catch(erro => {
        console.error("Erro encontrado: ", erro);
    });
}

function deletar_medico_fun(e) {
    var amount = e.currentTarget.value;

    let options = {
        method: "DELETE"
    }

    fetch("https://ifsp.ddns.net/webservices/clinicaMedica/medicos/" + amount, options)
    .then(resposta => {
        if(!resposta.ok){
            throw new Error("Erro ao deletar");
        }
        return resposta.json();
    })
    .then(dados => {
        let linha = this.parentElement.parentElement.parentElement;
        linha.remove();
    })
    .catch(erro => {
        console.error("Erro encontrado: ", erro);
    });
}

function add_paciente_lista(dados_p){
    
    lista_paciente.innerHTML='';

        for(dado of dados_p){
            tr_new = document.createElement('tr');

            td_nome = tr_new.appendChild(document.createElement('td'));
            td_nome.innerHTML = JSON.stringify(dado.nome).replace('"', '').replace('"', '');
            
            td_nasc = tr_new.appendChild(document.createElement('td'));
            td_nasc.innerHTML = JSON.stringify(dado.dataNascimento).replace('"', '').replace('"', '');
            
            td_cad = tr_new.appendChild(document.createElement('td'));
            td_cad.innerHTML = JSON.stringify(dado.dataCadastro).replace('"', '').replace('"', '');

            botoes = document.createElement('div');
            botoes.classList.add("buttons");

            consultas = document.createElement('button');
            consultas.classList.add("button");
            consultas.classList.add("is-primary");
            span_c = document.createElement('span');
            span_c_icon = document.createElement('span');
            span_c_icon.classList.add("icon");
            ic = document.createElement('i');
            ic.classList.add("far");
            ic.classList.add("fa-eye");
            ic.innerHTML = "👁"
            span_c_icon.appendChild(ic)
            span_c.appendChild(span_c_icon)
            span_c.innerHTML = span_c.innerHTML+"Ver Consultas"
            consultas.appendChild(span_c)

            consultas.value = dado.id

            consultas.addEventListener("click", consulta_pac_fun);

            editar = document.createElement('button');
            span_e = document.createElement('span');

            editar.classList.add("button");
            editar.classList.add("is-warning");

            span_e_icon = document.createElement('span');
            span_e_icon.classList.add("icon");
            ie = document.createElement('i');
            ie.classList.add("fas");
            ie.classList.add("fa-pencil-alt");
            ie.innerHTML = "✏"
            span_e_icon.appendChild(ie)
            span_e.appendChild(span_e_icon)
            span_e.innerHTML = span_e.innerHTML+"Editar"

            editar.appendChild(span_e)

            editar.value = dado.id

            editar.addEventListener("click", editar_pac_fun);

            deletar = document.createElement('button');
            span_d = document.createElement('span');

            deletar.classList.add("button");
            deletar.classList.add("is-danger");

            span_d_icon = document.createElement('span');
            span_d_icon.classList.add("icon");
            id = document.createElement('i');
            id.classList.add("far");
            id.classList.add("fa-trash-alt");
            id.innerHTML = "🗑"
            span_d_icon.appendChild(id)
            span_d.appendChild(span_d_icon)
            span_d.innerHTML = span_d.innerHTML+"Deletar"

            deletar.appendChild(span_d)

            deletar.value = dado.id

            deletar.addEventListener("click", deletar_pac_fun); 

            botoes.appendChild(consultas);
            botoes.appendChild(editar);
            botoes.appendChild(deletar);

            td_botoes = tr_new.appendChild(document.createElement('td'));
            td_botoes.appendChild(botoes)

            lista_paciente.appendChild(tr_new);
        }
}

function add_medico_lista(medicos, especialidades) {

    lista_medico.innerHTML = '';

    for (medico of medicos) {

        let nomeEspecialidade = '';
        for (let esp of especialidades) {
            if (esp.id == medico.idEspecialidade) {
                nomeEspecialidade = esp.nome;
                break;
            }
        }

        let tr_new = document.createElement('tr');

        let td_nome = tr_new.appendChild(document.createElement('td'));
        td_nome.innerHTML = medico.nome;

        let td_data = tr_new.appendChild(document.createElement('td'));
        td_data.innerHTML = medico.dataCadastro;

        let td_esp = tr_new.appendChild(document.createElement('td'));
        td_esp.innerHTML = nomeEspecialidade;

        let botoes = document.createElement('div');
        botoes.classList.add("buttons");

        let consultas = document.createElement('button');
        consultas.classList.add("button", "is-primary");
        let span_c = document.createElement('span');
        let span_c_icon = document.createElement('span');
        span_c_icon.classList.add("icon");
        let ic = document.createElement('i');
        ic.classList.add("far", "fa-eye");
        ic.innerHTML = "👁";
        span_c_icon.appendChild(ic);
        span_c.appendChild(span_c_icon);
        span_c.innerHTML += "Ver Consultas";
        consultas.appendChild(span_c);
        consultas.value = medico.id;
        consultas.addEventListener("click", consulta_medico_fun);

        let editar = document.createElement('button');
        editar.classList.add("button", "is-warning");
        let span_e = document.createElement('span');
        let span_e_icon = document.createElement('span');
        span_e_icon.classList.add("icon");
        let ie = document.createElement('i');
        ie.classList.add("fas", "fa-pencil-alt");
        ie.innerHTML = "✏";
        span_e_icon.appendChild(ie);
        span_e.appendChild(span_e_icon);
        span_e.innerHTML += "Editar";
        editar.appendChild(span_e);
        editar.value = medico.id;
        editar.addEventListener("click", editar_medico_fun);

        let deletar = document.createElement('button');
        deletar.classList.add("button", "is-danger");
        let span_d = document.createElement('span');
        let span_d_icon = document.createElement('span');
        span_d_icon.classList.add("icon");
        let idel = document.createElement('i');
        idel.classList.add("far", "fa-trash-alt");
        idel.innerHTML = "🗑";
        span_d_icon.appendChild(idel);
        span_d.appendChild(span_d_icon);
        span_d.innerHTML += "Deletar";
        deletar.appendChild(span_d);
        deletar.value = medico.id;
        deletar.addEventListener("click", deletar_medico_fun);

        botoes.appendChild(consultas);
        botoes.appendChild(editar);
        botoes.appendChild(deletar);

        let td_botoes = tr_new.appendChild(document.createElement('td'));
        td_botoes.appendChild(botoes);

        lista_medico.appendChild(tr_new);
    }
}

function cadastrar_paciente(e){
    let pac_nome = document.getElementById("paciente_nome").value;
    let pac_data = document.getElementById("paciente_data").value;

    if(pac_nome == "" || pac_data == ""){
        alert("Preencha todos os campos");
        return;
    }

    let hoje = new Date();
    hoje.setHours(0,0,0,0);

    let dataNasc = new Date(pac_data);

    if(dataNasc > hoje){
        alert("Data inválida, deve ser hoje ou anterior.");
        return;
    }

    let body = {
        nome: pac_nome,
        dataNascimento: pac_data
    };

    let options = {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    };

    fetch("https://ifsp.ddns.net/webservices/clinicaMedica/pacientes", options)
        .then(resposta => {
            if(!resposta.ok){
                throw new Error("Erro ao cadastrar");
            }
            return resposta.json();
        })
        .then(dado => {

            pacientes_dados.push(dado);
            add_paciente_lista(pacientes_dados);

            document.getElementById("paciente_nome").value = "";
            document.getElementById("paciente_data").value = "";

            fecharModais();
        })
        .catch(erro => {
            console.error("Erro encontrado: ", erro);
        });
}

function cadastrar_consulta(e){
    let idPaciente = document.getElementById("Select_Paciente").value;
    let idMedico   = document.getElementById("Select_Medico").value;

    let dataConsulta = document.getElementById("consulta_data").value;
    let horaConsulta = document.getElementById("consulta_hora").value;

    if(idPaciente == "" || idMedico == "" || dataConsulta == "" || horaConsulta == ""){
        alert("Preencha todos os campos");
        return;
    }

    let dataCompleta = dataConsulta + " " + horaConsulta + ":00";

    let agora = new Date();
    let dataUser = new Date(dataCompleta);

    if(dataUser <= agora){
        alert("A data da consulta deve ser no futuro.");
        return;
    }

    let body = {
        idPaciente: Number(idPaciente),
        idMedico: Number(idMedico),
        data: dataCompleta
    };

    let options = {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    };

    fetch("https://ifsp.ddns.net/webservices/clinicaMedica/consultas", options)
        .then(resposta => {
            if(!resposta.ok){
                throw new Error("Erro ao cadastrar consulta");
            }
            return resposta.json();
        })
        .then(dados_c => {
            fecharModais();
        })
        .catch(erro => {
            console.error("Erro encontrado: ", erro);
        });
}

function cadastrar_medico() {

    let nome = document.getElementById("medico_nome").value;
    let idEspecialidade = document.getElementById("Select_Especialidade").value;

    if (nome === "" || idEspecialidade === "") {
        alert("Preencha todos os campos");
        return;
    }

    let body = {
        nome: nome,
        idEspecialidade: Number(idEspecialidade)
    };

    fetch("https://ifsp.ddns.net/webservices/clinicaMedica/medicos", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })
    .then(res => {
        if (!res.ok) {
            throw new Error("Erro ao cadastrar médico");
        }
        return res.json();
    })
    .then(novoMedico => {

        medicos_dados.push(novoMedico);
        add_medico_lista(medicos_dados, especialidades_dados);

        document.getElementById("medico_nome").value = "";
        document.getElementById("Select_Especialidade").value = "";

        fecharModais();
    })
    .catch(err => console.error(err));
}

let options = {
    method: "GET"
} 

fetch("https://ifsp.ddns.net/webservices/clinicaMedica/especialidades", options)
    .then(res => {
        if (!res.ok) {
            throw new Error("Houve algum erro");
        }
        return res.json();
    })
    .then(dados_e => {

        especialidades_dados = dados_e;

        let selectsFiltro = document.getElementsByClassName("Search_Especialidade");
        for (let sel of selectsFiltro) {
            sel.innerHTML = "";
        }

        for (let sel of selectsFiltro) {
            let opTodas = document.createElement("option");
            opTodas.value = "todas";
            opTodas.innerHTML = "Todas";
            sel.appendChild(opTodas);
        }

        let selectCadastro = document.getElementById("Select_Especialidade");
        if (selectCadastro) {
            selectCadastro.innerHTML = "";
        }

        for (let esp of dados_e) {

            for (let sel of selectsFiltro) {
                let opFiltro = document.createElement("option");
                opFiltro.value = esp.id;
                opFiltro.innerHTML = esp.nome;
                sel.appendChild(opFiltro);
            }

            if (selectCadastro) {
                let opCad = document.createElement("option");
                opCad.value = esp.id;
                opCad.innerHTML = esp.nome;
                selectCadastro.appendChild(opCad);
            }
        }
    })
    .catch(erro => {
        console.error("Erro encontrado: ", erro);
    });

fetch("https://ifsp.ddns.net/webservices/clinicaMedica/pacientes", options)
    .then(resposta => {
    if (!resposta.ok) {
        throw new Error("Houve algum erro");
    }
        return resposta.json();
    })
    .then(dados_p => {
        add_paciente_lista(dados_p)
        pacientes_dados = dados_p
    })
    .catch(erro => {
        console.error("Erro encontrado: ", erro);
    });

fetch("https://ifsp.ddns.net/webservices/clinicaMedica/medicos", options)
    .then(resposta => {
    if (!resposta.ok) {
        throw new Error("Houve algum erro");
    }
        return resposta.json();
    })
    .then(dados_m => {
        add_medico_lista(dados_m, especialidades_dados)
        medicos_dados = dados_m
    })
    .catch(erro => {
        console.error("Erro encontrado: ", erro);
    });
    
fetch("https://ifsp.ddns.net/webservices/clinicaMedica/consultas", options)
    .then(resposta => {
    if (!resposta.ok) {
        throw new Error("Houve algum erro");
    }
        return resposta.json();
    })
    .then(dados_c => {
        consultas_dados = dados_c
    })
    .catch(erro => {
        console.error("Erro encontrado: ", erro);
    });