function cadastrarCliente() {
    const nome = document.getElementById("nome").value;
    const cpf = document.getElementById("cpf").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;
    const dataNascimento = document.getElementById("dataNascimento").value;
    const cep = document.getElementById("cep").value;
  
    const novoCliente = {
      nome,
      cpf,
      email,
      telefone,
      dataNascimento,
      cep
    };
  
    // Recupera a lista atual de clientes (se existir), ou cria uma nova
    let clientes = JSON.parse(localStorage.getItem("clientes")) || [];
  
    // Adiciona o novo cliente
    clientes.push(novoCliente);
  
    // Salva a lista atualizada no localStorage
    localStorage.setItem("clientes", JSON.stringify(clientes));
  
    alert("Cliente cadastrado com sucesso!");
  
    // Redireciona para a página de início
    window.location.href = "Inicio.html";
  }
  
  function cadastrarReserva() {
    const cpf = document.getElementById("CPF").value;
    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;
    const pessoas = parseInt(document.getElementById("pessoas").value);
    const tipoQuarto = document.getElementById("tipoQuarto").value;
  
    if (!cpf || !checkin || !checkout || !pessoas || !tipoQuarto) {
      alert("Por favor, preencha todos os campos.");
      return;
    }
  
    const novaReserva = {
      cpf,
      checkin,
      checkout,
      pessoas,
      tipoQuarto
    };
  
    // Pega o array já salvo ou cria um novo
    let reservas = JSON.parse(localStorage.getItem("reservas")) || [];
  
    reservas.push(novaReserva);
  
    localStorage.setItem("reservas", JSON.stringify(reservas));
  
    alert("Reserva cadastrada com sucesso!");
  
    // Limpar os campos
    document.getElementById("CPF").value = "";
    document.getElementById("checkin").value = "";
    document.getElementById("checkout").value = "";
    document.getElementById("pessoas").value = 1;
    document.getElementById("tipoQuarto").value = "";
  
    // Redirecionar para a página inicial (opcional)
    // window.location.href = "inicio.html";
  }