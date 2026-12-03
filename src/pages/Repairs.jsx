import { useState } from "react";
import RepairHero from "../components/RepairHero";
import RepairBody from "../components/RepairBody";
import InquiryForm from "../components/InquiryForm";

const Repairs = () => {
  const [form, setForm] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const handleOpenForm = (serviceTitle = "") => {
    setSelectedService(serviceTitle);
    setForm(true);
  };

  return (
    <>
      <RepairHero onOpenForm={() => handleOpenForm("")} />
      <RepairBody onOpenForm={handleOpenForm} />
      <InquiryForm
        isOpen={form}
        onClose={() => setForm(false)}
        defaultService={selectedService}
      />
    </>
  );
};

export default Repairs;