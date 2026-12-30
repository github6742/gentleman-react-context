// objetivo: se utiliza para memorizar una instancia de una funcion
// hace que un hijo no renderize

// Ejemplo:
// Tenes un numero de telefono que llamas con frecuencia
// En vez de marcarlo continuamente lo vamos a almacenar en los contactos del telefono
// A menos el numero cambie, siempre utilizo el mismo contacto

import { useCallback } from "react";
import { useState } from "react";
import { memo } from "react";
interface Contact {
  id: number;
  name: string;
  phone: string;
}
interface ContactProps {
  contact: Contact;
  onCall: (phone: string) => void;
}

const ContactCard = memo(({ contact, onCall }: ContactProps) => {
  console.log(`Renderizando contacto: ${contact.name}`);
  return (
    <div>
      <h3>{contact.name}</h3>
      <p>Telefono: {contact.phone}</p>
      <button onClick={() => onCall(contact.name)}>Llamar</button>
    </div>
  );
});

export const PhoneBook = () => {
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: 1,
      name: "Manzana",
      phone: "123-456-7890",
    },
    {
      id: 2,
      name: "Pera",
      phone: "231-456-7777",
    },
    {
      id: 3,
      name: "Leche",
      phone: "564-560-9863",
    },
  ]);

  const [log, setLog] = useState<string>("");

  const makeCall = useCallback(
    (name: string) => setLog(`Llamando al ${name}`),
    [],
  );

  const addContact = () => {
    const newContact = {
      id: contacts.length + 1,
      name: "taranto",
      phone: "011-4135-9000",
    };
    setContacts([...contacts, newContact]);
  };
  return (
    <div>
      <h2>Agenda de Contactos</h2>
      {contacts.map((contact) => (
        <ContactCard key={contact.id} contact={contact} onCall={makeCall} />
      ))}
      <button onClick={addContact}>Agregar Contacto</button>
      <p>{log}</p>
    </div>
  );
};
