import React, { useMemo, useState } from "react";
import { useTransactions } from "@/context/TransactionsContext";
import { Transaction } from "@/transactionType";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from '@heroui/table';
import { Button } from "@heroui/button";
import { TransactionModal } from "./TransactionModal";
import { Select, SelectItem } from "@heroui/select";
import { Pagination } from "@heroui/pagination";

type SortColumn = keyof Transaction;
type SortDirection = "ascending" | "descending";

const TransactionsTable: React.FC = () => {
    const { transactions } = useTransactions();
    const [openModal, setOpenModal] = useState(false);
    const [filter, setFilter] = useState<string>("all");
    const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
    const [sortColumn, setSortColumn] = useState<SortColumn | null>(null);
    const [sortDirection, setSortDirection] = useState<SortDirection>("ascending");
    const [page, setPage] = React.useState(1);
    const rowsPerPage = 20;

    /**
     * Filtered transaction based on Status
     */
    const filteredTransactions = useMemo(() => {
        return filter === "all" ? transactions : transactions.filter(t => t.status === filter);
    }, [transactions, filter]);

    /**
     * Sorted Transactions based on filter and column sort / direction
     */
    const sortedTransactions = useMemo(() => {
        if (!sortColumn) return filteredTransactions;

        return [...filteredTransactions].sort((a, b) => {
            let left = a[sortColumn];
            let right = b[sortColumn];
            let compare = 0;

            if (typeof left === "number" && typeof right === "number") {
                compare = left - right;
            } else {
                compare = String(left).toLowerCase().localeCompare(String(right).toLowerCase());
            }

            return sortDirection === "ascending" ? compare : -compare;
        });
    }, [filteredTransactions, sortColumn, sortDirection]);

    /**
     * sets up pagination list of transactions 
     */
    const paginatedTransactions = React.useMemo(() => {
        const start = (page - 1) * rowsPerPage;
        const end = start + rowsPerPage;

        return sortedTransactions.slice(start, end);
    }, [page, sortedTransactions]);

    /**
     * Handles column sorting
     * @param column 
     */
    const handleSort = (column: SortColumn) => {
        if (sortColumn === column) {
            setSortDirection(prev => (prev === "ascending" ? "descending" : "ascending"));
        } else {
            setSortColumn(column);
            setSortDirection("ascending");
        }
    };

    /**
     * set the transaction we are going to use when editing in modal
     * @param transaction 
     */
    const setEditTransaction = (transaction: Transaction) => {
        setSelectedTransaction(transaction);
        setOpenModal(true);
    }

    if (sortedTransactions.length === 0)
        return <p className="text-gray-500 text-center">No transactions yet.</p>;

    return (
        <>
            <div>
                <Button className='addBtn' onPress={() => setOpenModal(true)}>Add+</Button>
            </div>
            <div style={{ width: "10%", paddingBottom: 5 }}>
                <Select
                    label="Filter Status"
                    selectedKeys={[filter]}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <SelectItem key="all">All</SelectItem>
                    <SelectItem key="completed">Completed</SelectItem>
                    <SelectItem key="pending">Pending</SelectItem>
                    <SelectItem key="failed">Failed</SelectItem>
                </Select>
            </div>
            <Table
                aria-label="Example static table"
                shadow="none"
                isStriped
                classNames={{
                    base: 'border border-default-200 rounded-large',
                }}
                bottomContent={
                    <div className="flex w-full justify-center">
                        <Pagination
                            isCompact
                            showControls
                            showShadow
                            color="secondary"
                            page={page}
                            total={Math.ceil(sortedTransactions.length / rowsPerPage)}
                            onChange={(page) => setPage(page)}
                        />
                    </div>
                }
            >
                <TableHeader>
                    <TableColumn onClick={() => handleSort("id")}>
                        Id
                        {sortColumn === "id" && sortDirection === "ascending" ? '↓' : ''}
                        {sortColumn === "id" && sortDirection === "descending" ? '↑' : ''}
                    </TableColumn>
                    <TableColumn onClick={() => handleSort("date")}>
                        Date
                        {sortColumn === "date" && sortDirection === "ascending" ? '↓' : ''}
                        {sortColumn === "date" && sortDirection === "descending" ? '↑' : ''}
                    </TableColumn>
                    <TableColumn onClick={() => handleSort("description")}>
                        Descripition
                        {sortColumn === "description" && sortDirection === "ascending" ? '↓' : ''}
                        {sortColumn === "description" && sortDirection === "descending" ? '↑' : ''}
                    </TableColumn>
                    <TableColumn onClick={() => handleSort("amount")}>
                        Amount
                        {sortColumn === "amount" && sortDirection === "ascending" ? '↓' : ''}
                        {sortColumn === "amount" && sortDirection === "descending" ? '↑' : ''}
                    </TableColumn>
                    <TableColumn onClick={() => handleSort("status")}>
                        Status
                        {sortColumn === "status" && sortDirection === "ascending" ? '↓' : ''}
                        {sortColumn === "status" && sortDirection === "descending" ? '↑' : ''}
                    </TableColumn>
                </TableHeader>
                <TableBody>
                    {paginatedTransactions.map((transaction: Transaction) => (
                        transaction &&
                        <TableRow key={transaction.id} onClick={() => { setEditTransaction(transaction) }}>
                            <TableCell>{transaction.id}</TableCell>
                            <TableCell>{transaction.date}</TableCell>
                            <TableCell>{transaction.description}</TableCell>
                            <TableCell>${transaction.amount}</TableCell>
                            <TableCell>{transaction.status}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <TransactionModal isOpen={openModal} setIsOpen={setOpenModal} transaction={selectedTransaction} setSelectedTransaction={setSelectedTransaction} />
        </>
    );
};

export default TransactionsTable;
