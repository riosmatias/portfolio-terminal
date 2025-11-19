const promtInput = document.getElementById('promtInput');
const terminal = document.getElementById('terminal');
const terminalWindow = document.getElementById('terminalWindow');
const date = document.getElementById('date');

// --- Historial de comandos ---
let commandHistory = [];
let historyIndex = -1;

// Enfocar input (pone el cursor) y mostrar fecha
promtInput.focus();
date.innerText = new Date().toDateString();
terminalWindow.addEventListener('click', () => promtInput.focus());

// Captura teclas
promtInput.addEventListener('keydown', (event) => {
  if (event.key === "Enter") {
    enterCommand(event); /*Cuando el usuario presiona Enter, ejecuta la función enterCommand. */
  } else if (event.key === "ArrowUp") {
    event.preventDefault(); // evita moverse al principio del texto
    if (commandHistory.length > 0 && historyIndex < commandHistory.length - 1) {
      historyIndex++;
      promtInput.value = commandHistory[commandHistory.length - 1 - historyIndex];
    }
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    if (historyIndex > 0) {
      historyIndex--;
      promtInput.value = commandHistory[commandHistory.length - 1 - historyIndex];
    } else if (historyIndex === 0) {
      historyIndex = -1;
      promtInput.value = '';
    }
  }
});

const enterCommand = (event) => {
  const command = event.target.value.trim();
  if (command !== '') {
    commandHistory.push(command);
  }
  historyIndex = -1; // resetea el índice del historial

  const promtElement = document.getElementById('promptClone').cloneNode(true);
  promtElement.classList.remove('hidden'); //Le quita la clase hidden (ahora se ve)
  promtElement.getElementsByClassName('promtCloneInput')[0].innerHTML = command; //Inserta lo que el usuario escribió dentro de .promtCloneInput
  promtElement.setAttribute('id', null);
  promtElement.getElementsByClassName('promtCloneContent')[0].appendChild(selectCommandBlock(command)); //Busca qué comando es (help, about, etc.) y genera el contenido adecuado con selectCommandBlock.
  terminal.appendChild(promtElement); //Agrega ese nuevo bloque al final de la terminal.
  promtInput.value = ''; //Limpia el input.
  promtInput.scrollIntoView({ block: 'start' });
}

const selectCommandBlock = (command) => {
  const lowerCommand = command.toLowerCase(); //Convierte el comando a minúsculas y lo devuelve
  switch (lowerCommand) {
    case 'help':
    case 'about':
    case 'social':
    case 'skills':
    case 'education':
    case 'experience':
    case 'projects':
      return getCommandTemplate(lowerCommand);
    case 'clear':
      return clearCommand();
    default:
      return notFoundCommand(command);
  }
}


//Clona una sección (por ejemplo #about) y la muestra en pantalla.
const getCommandTemplate = (command) => {
  const element = document.getElementById(command).cloneNode(true);
  element.classList.remove('hidden');
  element.setAttribute('id', null);
  return element;
}

const clearCommand = () => {
  terminal.innerHTML = ''; //impia todo el contenido de la terminal
  const element = document.createElement('span'); 
  return element; //Devuelve un span vacio
}

const notFoundCommand = (command) => {
  const element = document.createElement('span');
  element.innerText = `-bash: ${command}: command not found`;
  element.classList.add('error');
  return element;
}
