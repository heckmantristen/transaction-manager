import React, { useEffect, useState } from "react";
import { Transaction } from "@/transactionType";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from "@heroui/modal";
import { Button } from "@heroui/button";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select"
import { useTransactions } from "@/context/TransactionsContext";

interface Props {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  transaction?: Transaction | null;
  setSelectedTransaction: (transaction: Transaction | null) => void
}

export const TransactionModal: React.FC<Props> = ({
  isOpen,
  setIsOpen,
  transaction,
  setSelectedTransaction,
}) => {
  const { addTransaction, updateTransaction } = useTransactions();
  const [date, setDate] = useState(transaction?.date || "");
  const [description, setDescription] = useState(transaction?.description || "");
  const [amount, setAmount] = useState<number>(transaction ? transaction.amount : 0);
  const [status, setStatus] = useState(transaction?.status || "pending");
  const [errors, setErrors] = useState<{
    date?: string;
    description?: string;
    amount?: string;
    status?: string;
  }>({});

  /*
  * set data if we are editing transaction or creating a new one
  */
  useEffect(() => {
    if (transaction) {
      setDate(transaction.date);
      setDescription(transaction.description);
      setAmount(transaction.amount);
      setStatus(transaction.status);
    } else {
      setDate(new Date().toISOString().split("T")[0]);
      setDescription("");
      setAmount(0);
      setStatus("pending");
    }
  }, [transaction]);

  /**
   * Cancel A Transaction create or edit 
   */
  const cancel = () => {
    setDate(new Date().toISOString().split("T")[0]);
    setDescription("");
    setAmount(0);
    setStatus("pending");
    setErrors({});
    setSelectedTransaction(null);
    setIsOpen(false);
  }

  /**
   * Saves a Transaction
   * @returns 
   */
  const saveTransaction = () => {
    if (!validateForm()) return;

    const updatedTransaction = {
        id: transaction ? transaction.id : -1,
        date,
        description,
        amount,
        status
      };

    if (transaction) {
      updateTransaction(updatedTransaction);
    } else {
      addTransaction(updatedTransaction);
    }

    setSelectedTransaction(null);
    setIsOpen(false);
  }

  /**
   * Validation for form elements 
   * @returns 
   */
  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!date) newErrors.date = "Date is required.";
    else if (isNaN(Date.parse(date))) newErrors.date = "Invalid date.";

    if (!description || !description.trim()) newErrors.description = "Description is required";

    if (amount <= 0) newErrors.amount = "Amount must be greater than zero.";
    else if (!/^\d+(\.\d{1,2})?$/.test(amount.toString())) newErrors.amount = "Only up to 2 decimals allowed.";
    else if (!amount) newErrors.amount = "Amount is required.";

    if (!status) newErrors.status = "Status is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return (
    <>
      <Modal isOpen={isOpen} placement="top-center" onOpenChange={cancel}>
        <ModalContent>
          <ModalHeader>
            {transaction ? "Edit Transaction" : "Add Transaction"}
          </ModalHeader>
          <ModalBody>
            <Form>
            <Input
              label="Date"
              labelPlacement="outside"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              isRequired
              isInvalid={!!errors.date}
              errorMessage={errors.date}
            />
            <Input
              label="Description"
              labelPlacement="outside"
              value={description}
              placeholder="description"
              onChange={(e) => setDescription(e.target.value)}
              isRequired
              isInvalid={!!errors.description}
              errorMessage={errors.description}
            />
            <Input
              label="Amount"
              labelPlacement="outside"
              placeholder="0.00"
              value={amount.toString()}
              startContent={
                <div className="pointer-events-none flex items-center">
                  <span className="text-default-400 text-small">$</span>
                </div>
              }
              onChange={(e) => setAmount(Number(e.target.value))}
              type="number"
              isRequired
              isInvalid={!!errors.amount}
              errorMessage={errors.amount}
            />
            <Select
              label="Status"
              labelPlacement="outside"
              selectedKeys={[status]}
              isRequired
              isInvalid={!!errors.status}
              errorMessage={errors.status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <SelectItem key="pending">pending</SelectItem>
              <SelectItem key="completed">completed</SelectItem>
              <SelectItem key="failed">failed</SelectItem>
            </Select>
          </Form>
          </ModalBody>
          <ModalFooter>
            <Button variant="flat" onPress={() => cancel()}>
              Cancel
            </Button>
            <Button  onPress={() => saveTransaction()}>
              Save
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};
