function analizarWSDL() {
    const resultado = document.getElementById("resultado");
    resultado.textContent = "⏳ Analizando archivo WSDL...";

    setTimeout(() => {
        resultado.textContent =
`<definitions name="UsuarioService">

  <service name="UsuarioService">
    <port name="UsuarioPort" binding="tns:UsuarioBinding">
      <soap:address location="https://api.ejemplo.com/usuarios"/>
    </port>
  </service>

  <portType name="UsuarioPortType">
    <operation name="getUsuario">
      <input message="tns:getUsuarioRequest"/>
      <output message="tns:getUsuarioResponse"/>
    </operation>
  </portType>

</definitions>`;
    }, 1500);
}


function consumirSOAP() {
    const respuesta = document.getElementById("respuesta");
    respuesta.textContent = "⏳ Enviando mensaje SOAP...";

    setTimeout(() => {
        respuesta.textContent =
`<soap:Envelope>
  <soap:Body>
    <getUsuarioResponse>
      <nombre>Juan</nombre>
      <edad>30</edad>
    </getUsuarioResponse>
  </soap:Body>
</soap:Envelope>`;
    }, 1500);
}


function consumirGraphQL() {
    const resultado = document.getElementById("resultado");
    resultado.textContent = "⏳ Ejecutando consulta GraphQL...";

    setTimeout(() => {
        const respuesta = {
            data: {
                producto: {
                    id: 101,
                    nombre: "Laptop",
                    precio: 1200,
                    stock: true
                }
            }
        };

        resultado.textContent = JSON.stringify(respuesta, null, 2);
    }, 1300);
}


function simularGET() {
    mostrarResultado("GET", {
        usuarios: [
            { id: 1, nombre: "Carlos" },
            { id: 2, nombre: "María" }
        ]
    });
}

function simularPOST() {
    mostrarResultado("POST", {
        mensaje: "Usuario creado correctamente",
        usuario: {
            id: 3,
            nombre: "Ana"
        }
    });
}

function simularPUT() {
    mostrarResultado("PUT", {
        mensaje: "Usuario actualizado",
        usuario: {
            id: 1,
            nombre: "Carlos López"
        }
    });
}

function simularDELETE() {
    mostrarResultado("DELETE", {
        mensaje: "Usuario eliminado correctamente"
    });
}

function mostrarResultado(metodo, datos) {
    const resultado = document.getElementById("resultado-rest");
    resultado.textContent = `⏳ Ejecutando ${metodo}...`;

    setTimeout(() => {
        resultado.textContent = JSON.stringify(datos, null, 2);
    }, 1000);
}
