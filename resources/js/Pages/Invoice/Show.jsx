import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/Components/ui/card";
import UserLayout from "@/Layouts/UserLayout";
import { Head } from "@inertiajs/react";
import { IconClock, IconTrash } from "@tabler/icons-react";
import React from "react";
import UnpaidSection from "./Partials/UnpaidSection";
import ConfirmDelete from "../../Components/ConfirmDelete";

function Show({ invoice, paymentMethods }) {
    const [openConfirmDelete, setOpenConfirmDelete] = React.useState(false);
    return (
        <div className="max-w-4xl">
            <Head title={invoice.invoice_number} />
            <ConfirmDelete
                text={`Apakah kamu yakin ingin menghapus invoice ini?`}
                urlDelete={`invoice/${invoice.id}`}
                openConfirmDelete={openConfirmDelete}
                setOpenConfirmDelete={setOpenConfirmDelete}
            />
            <Card className="p-6 space-y-6">
                <CardHeader>
                    <CardTitle className="flex items-center">
                        Invoice {invoice.invoice_number}
                        {invoice.status === "unpaid" && (
                            <button
                                onClick={() => setOpenConfirmDelete(true)}
                                className="ml-1 text-red-400"
                            >
                                <IconTrash size={20} />
                            </button>
                        )}
                    </CardTitle>
                    <CardDescription>
                        {invoice.status === "unpaid"
                            ? `Tagihan untuk invoice ini belum dibayar, silahkan lakukan pembayaran sebelum tanggal ${invoice.expired_at}`
                            : `Invoice ini sudah dibayar pada tanggal ${invoice.paid_at}`}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Card className="p-6">
                        <div className="mb-6">
                            <span className="text-sm text-muted-foreground">
                                Total
                            </span>
                            <strong className="block text-xl font-semibold">
                                {invoice.currency} {invoice.total.toLocaleString()}
                            </strong>
                        </div>
                        <div className="mb-6">
                            <span className="text-sm text-muted-foreground">
                                Paket
                            </span>
                            <strong className="block text-xl font-semibold">
                                {invoice.package_name}
                            </strong>
                        </div>
                        <div className="mb-6">
                            <span className="text-sm text-muted-foreground">
                                Dibayar Pada
                            </span>
                            <strong className="block text-xl font-semibold">
                                <span
                                    className={`${
                                        invoice.status === "unpaid"
                                            ? "text-red-500"
                                            : "text-green-500"
                                    }`}
                                >
                                    {invoice.paid_at === null
                                        ? "Belum Dibayar"
                                        : invoice.paid_at}
                                </span>
                            </strong>
                        </div>
                        {invoice.status === "unpaid" && (
                            <UnpaidSection
                                paymentMethods={paymentMethods}
                                invoice={invoice}
                            />
                        )}
                    </Card>
                </CardContent>
            </Card>
        </div>
    );
}

export default Show;
Show.layout = (page) => <UserLayout children={page} needFull={true} />;
