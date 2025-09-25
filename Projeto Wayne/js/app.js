// ===== RECURSOS ORIGINAIS =====
const recursosOriginais = [
    { id: 1, nome: "Rádio Comunicador", categoria: "Equipamento" },
    { id: 2, nome: "Coletes à prova de balas", categoria: "Equipamento" },
    { id: 3, nome: "Lanternas Táticas", categoria: "Equipamento" },
    { id: 4, nome: "Veículo de Patrulha", categoria: "Veículo" },
    { id: 5, nome: "Moto de Patrulha", categoria: "Veículo" },
    { id: 6, nome: "Drone de Vigilância", categoria: "Veículo" },
    { id: 7, nome: "Câmera de Segurança", categoria: "Dispositivo" },
    { id: 8, nome: "Sensor de Movimento", categoria: "Dispositivo" },
    { id: 9, nome: "Alarme Sonoro", categoria: "Dispositivo" }
];

// ===== CARREGAR DADOS =====
let recursos = JSON.parse(localStorage.getItem("recursos")) || [...recursosOriginais];
let contadorId = recursos.length + 1;
let recursoConfirmando = null;
let recursoEditando = null;

// ===== FUNÇÕES =====
function salvarRecursos(){ localStorage.setItem("recursos", JSON.stringify(recursos)); }

function atualizarTabela(){
    const tabela = document.getElementById("tabelaRecursos");
    tabela.innerHTML = "";
    recursos.forEach(r=>{
        let acoes = "";
        let trId = `recurso-${r.id}`;
        if(recursoConfirmando === r.id){
            acoes = `<span class="text-warning me-2">Quer remover?</span>
                     <button class="btn btn-danger btn-sm me-1" onclick="confirmarRemover(${r.id})">Sim</button>
                     <button class="btn btn-secondary btn-sm" onclick="cancelarRemover()">Não</button>`;
        } else if(recursoEditando === r.id){
            acoes = `<input type="text" id="editNome-${r.id}" value="${r.nome}" class="form-control form-control-sm d-inline-block me-1" style="width:40%">
                      <select id="editCategoria-${r.id}" class="form-select form-select-sm d-inline-block me-1" style="width:25%">
                        <option value="Equipamento" ${r.categoria==='Equipamento'?'selected':''}>Equipamento</option>
                        <option value="Veículo" ${r.categoria==='Veículo'?'selected':''}>Veículo</option>
                        <option value="Dispositivo" ${r.categoria==='Dispositivo'?'selected':''}>Dispositivo</option>
                      </select>
                      <button class="btn btn-success btn-sm me-1" onclick="salvarEdicao(${r.id})">Salvar</button>
                      <button class="btn btn-secondary btn-sm" onclick="cancelarEdicao()">Cancelar</button>`;
        } else {
            acoes = `<button class="btn btn-warning btn-sm me-1" onclick="editarRecurso(${r.id})">Editar</button>
                     <button class="btn btn-danger btn-sm" onclick="removerRecurso(${r.id})">Remover</button>`;
        }
        tabela.innerHTML += `<tr id="${trId}">
            <td>${r.id}</td>
            <td>${r.nome}</td>
            <td>${r.categoria}</td>
            <td>${acoes}</td>
        </tr>`;
    });
    atualizarDashboard();
}

function adicionarRecurso(){
    const nome = document.getElementById("nomeRecurso").value.trim();
    const categoria = document.getElementById("categoriaRecurso").value;
    if(!nome) return;
    recursos.push({id: contadorId++, nome, categoria});
    salvarRecursos();
    document.getElementById("nomeRecurso").value="";
    atualizarTabela();
}

function removerRecurso(id){ recursoConfirmando = id; atualizarTabela(); }

function confirmarRemover(id){
    const tr = document.getElementById(`recurso-${id}`);
    if(tr){
        tr.style.transition = "all 0.5s";
        tr.style.opacity=0;
        tr.style.transform="translateX(-50px)";
        setTimeout(()=>{
            recursos = recursos.filter(r=>r.id!==id);
            recursoConfirmando=null;
            salvarRecursos();
            atualizarTabela();
        },500);
    }
}

function cancelarRemover(){ recursoConfirmando=null; atualizarTabela(); }

function editarRecurso(id){ recursoEditando = id; atualizarTabela(); }

function salvarEdicao(id){
    const nome = document.getElementById(`editNome-${id}`).value.trim();
    const categoria = document.getElementById(`editCategoria-${id}`).value;
    if(!nome) return;
    const recurso = recursos.find(r=>r.id===id);
    recurso.nome=nome;
    recurso.categoria=categoria;
    recursoEditando=null;
    salvarRecursos();
    atualizarTabela();
}

function cancelarEdicao(){ recursoEditando=null; atualizarTabela(); }

function resetarRecursos(){ recursos=[...recursosOriginais]; contadorId=recursos.length+1; salvarRecursos(); atualizarTabela(); }

function atualizarDashboard(){
    document.getElementById("totalRecursos").textContent=recursos.length;
    document.getElementById("seguranca").textContent="Ativa";
    document.getElementById("usuarios").textContent=3;
    atualizarGraficos();
}

function atualizarGraficos(){
    if(!document.getElementById("chartRecursos")) return;
    const categorias = ["Equipamento","Veículo","Dispositivo"];
    const contagem = categorias.map(c=>recursos.filter(r=>r.categoria===c).length);
    const ctx = document.getElementById("chartRecursos").getContext("2d");
    if(window.chartRecursos) window.chartRecursos.destroy();
    window.chartRecursos = new Chart(ctx,{
        type:'doughnut',
        data:{labels:categorias,datasets:[{data:contagem, backgroundColor:['#00f0ff','#6a0dad','#00ff90'], borderWidth:2}]},
        options:{responsive:true, plugins:{legend:{labels:{color:'#00f0ff'}}}}
    });
    const ctx2 = document.getElementById("chartAtividades").getContext("2d");
    if(window.chartAtividades) window.chartAtividades.destroy();
    window.chartAtividades = new Chart(ctx2,{
        type:'bar',
        data:{labels:["Entradas","Saídas","Alertas","Manutenções"], datasets:[{data:[5,3,2,4], backgroundColor:['#00f0ff','#6a0dad','#00ff90','#ff0055']}]},
        options:{responsive:true, plugins:{legend:{display:false}}, scales:{x:{ticks:{color:'#00f0ff'}}, y:{ticks:{color:'#00f0ff'}, beginAtZero:true}}}
    });
}

// Inicialização
document.addEventListener("DOMContentLoaded",()=>{ atualizarTabela(); });
