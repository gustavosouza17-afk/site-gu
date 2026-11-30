

console.log(binario);

function binario() {
    let numero = document.getElementById("numero").value;

    let resultado = Number(numero).toString(2).padStart(8, "0");

    document.getElementById("resultado").innerHTML = `O resultado é: ${resultado}`;

}


function binarioIP() {
    let ip = document.getElementById("ip").value;

    let partes = ip.split(".");

    let resultado = partes.map(numero =>
        Number(numero).toString(2).padStart(8, "0")
    );

    document.getElementById("resultadoIP").innerHTML = `o resultado é: ${resultado}`;
        resultado.join(".");
}



function binarioIP() {
    let ip = document.getElementById("ip").value;
    let partes = ip.split(".");
    let resultado = document.getElementById("resultadoIP");

    if (
        partes.length !== 4 ||
        partes.some(n => !/^\d{1,3}$/.test(n) || Number(n) > 255)
    ) {
        resultado.innerText = "IP inválido!";
        return;
    }

    resultado.innerHTML = `
        <div class="octetos-resultado">
            ${partes.map((numero, i) => `
                <div class="octeto-resultado">
                    <small>Octeto ${i + 1}</small>

                    <h3>${Number(numero)}</h3>

                    <strong>
                        ${Number(numero).toString(2).padStart(8, "0")}
                    </strong>

                    <small>8 bits</small>
                </div>
            `).join("")}
        </div>
        <small>32 bits</small>
    `;
}