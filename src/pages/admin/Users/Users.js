import React, {useState} from 'react'
import { Tab, Button } from "semantic-ui-react";
import { BasicModal } from '../../../components/Shared';
import { UserForm } from '../../../components/Admin/Users';
import "./Users.scss";


export function Users() {
  const [showModal, setShowModal] = useState(false);
  const [ setReload] = useState(false);

  const onOpenCloseModal = () => setShowModal((prevState) => !prevState);
  const onReload = () => setReload((prevState) => !prevState);

    const panes = [
    {
      menuItem: "Usuarios activos",
      render: () => (
        <Tab.Pane attached={false}>
          <h1>Usu activos</h1>
        </Tab.Pane>
      ),
    },
    {
      menuItem: "Usuarios inactivos",
      render: () => (
        <Tab.Pane attached={false}>
          <h1>Usu no activos</h1>
        </Tab.Pane>
      ),
    },
  ];
  return (
    
  <>
      <div className="users-page">
        <Button className="users-page__add" primary onClick={onOpenCloseModal}>
          Nuevo usuario
        </Button>
        <Tab menu={{ secondary: true }} panes={panes} />
      </div>

      <BasicModal
        show={showModal}
        close={onOpenCloseModal}
        title="Crear nuevo usuario"
      >
        <UserForm close={onOpenCloseModal} onReload={onReload} />
      </BasicModal>
    </>

    
  )
}
