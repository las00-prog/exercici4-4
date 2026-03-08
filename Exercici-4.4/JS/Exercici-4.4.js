  function calcular(operacion) {
    let num1 = primero(document.getElementById("num1").value);
    let num2 = segundo(document.getElementById("num2").value);
    let resultat;

    switch (operacio) {
      case '+':
        resultat = num1 + num2;
        break;
      case '-':
        resultat = num1 - num2;
        break;
      case '*':
        resultat = num1 * num2;
        break;
      case '/':
        if (num2 === 0) {
          document.getElementById("resultat").innerHTML = "⚠️ No es pot dividir per 0";
          return;
        }
        resultat = num1 / num2;
        break;
      default:
        document.getElementById("resultat").innerHTML = "Operació no vàlida";
        return;
    }

    document.getElementById("resultat").innerHTML = `Resultat: ${resultat}`;
  }