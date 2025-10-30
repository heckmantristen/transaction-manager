import React, { useEffect, createContext, useContext, useState } from "react";
import { Transaction } from "@/transactionType";
import mockdata from "@/mockdata";

/**
 * Custom hook for transaction context
 * @returns 
 */
export const useTransactions = () => {
    const transactionsContext = useContext(TransactionsContext);
    if (!transactionsContext) throw new Error("useTransactions must be used inside TransactionsProvider");
    return transactionsContext;
}

interface TransactionsContextType {
    transactions: Transaction[];
    addTransaction: (transaction: Omit<Transaction, "id">) => void;
    updateTransaction: (transaction: Transaction) => void
}

const TransactionsContext = createContext<TransactionsContextType | undefined>(undefined);
/**
 * Context / Provider class which uses local storage to locally store transaction data 
 * @param param0 
 * @returns 
 */
export const TransactionsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {

    /**
     * Grab data from localStorage if it does not exists then call from mockdata
     */
    const [transactions, setTransactions] = useState<Transaction[]>(() => {
        const storedTransactions = localStorage.getItem("transactions");
        return storedTransactions ? JSON.parse(storedTransactions) : mockdata.filter((transaction): transaction is NonNullable<typeof transaction> => transaction != null);
    });

    /*
    * Save to localStorage 
    */
    useEffect(() => {
        localStorage.setItem("transactions", JSON.stringify(transactions));
    }, [transactions]);

    /**
     * Creats a new transaction. Id is generated 
     * @param transaction 
     */
    const addTransaction = (transaction: Omit<Transaction, "id">) => {
        const newTransaction = { ...transaction, id: generateId(transactions) };
        setTransactions(prev => [newTransaction, ...prev]);
    };

    /**
     * 
     * @param updated Update an existing transaction 
     */
    const updateTransaction = (updated: Transaction) => {
        setTransactions(prev => prev.map(t => (t.id === updated.id ? updated : t)));
    };

    return (
        <TransactionsContext.Provider value={{ transactions, addTransaction, updateTransaction }}>
            {children}
        </TransactionsContext.Provider>
    );
}

/**
 * quickly generate a unique ID based on heightest ID in list and adding one
 * @param transactions 
 * @returns number
 */
export const generateId = (transactions: Transaction[]): number => {
    const ids = transactions.map(transaction => transaction.id);
    return ids.length ? Math.max(...ids) + 1 : 1;
};