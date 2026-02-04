import CreateConfessionForm from "./CreateConfessionForm";
import AddButton from "./ui/AddButton";
import Modal from "./ui/Modal";

function AddConfession() {
  return (
    <div>
      <Modal>
        <Modal.Open opens="confession-form">
          <AddButton />
        </Modal.Open>
        <Modal.Window name="confession-form">
          <CreateConfessionForm />
        </Modal.Window>
      </Modal>
    </div>
  );
}

export default AddConfession;
