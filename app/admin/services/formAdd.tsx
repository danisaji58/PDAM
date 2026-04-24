'use client';

import Modal from "@/components/modal";
import { AddService } from "@/services/addService";
import { useState } from "react";
import { toast } from "react-toastify";

type PropsFormAdd = {
    formData?: {
        id?: number;
        name?: string;
        min_usage?: number;
        max_usage?: number;
        price?: number;
    };
    label: string;
    className: string;
};

const FormAddService = ({ formData, label, className }: PropsFormAdd) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [name, setName] = useState<string>(formData?.name || "");
    const [minUsage, setMinUsage] = useState<number>(formData?.min_usage || 0);
    const [maxUsage, setMaxUsage] = useState<number>(formData?.max_usage || 0);
    const [price, setPrice] = useState<number>(formData?.price || 0);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const validateForm = () => {
        const newErrors: { [key: string]: string } = {};
        if (!name.trim()) newErrors.name = "Nama service wajib diisi";
        if (minUsage < 0) newErrors.minUsage = "Min usage harus positif";
        if (maxUsage < minUsage) newErrors.maxUsage = "Max usage harus lebih besar dari min usage";
        if (price <= 0) newErrors.price = "Harga harus lebih dari 0";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsLoading(true);
        const serviceData = {
            name: name.trim(),
            min_usage: minUsage,
            max_usage: maxUsage,
            price,
        };

        try {
            const response = await AddService(serviceData);
            if (response.status) {
                toast.success(response.message, {
                    hideProgressBar: true,
                    containerId: "toastLogin",
                    autoClose: 2000,
                });
                setIsOpen(false);
                // Reset form
                setName("");
                setMinUsage(0);
                setMaxUsage(0);
                setPrice(0);
                setErrors({});
            } else {
                toast.error(response.message, {
                    hideProgressBar: true,
                    containerId: "toastLogin",
                    autoClose: 3000,
                });
            }
        } catch (error) {
            toast.error("Terjadi kesalahan saat menambah service", {
                hideProgressBar: true,
                containerId: "toastLogin",
                autoClose: 3000,
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleClose = () => {
        setIsOpen(false);
        setErrors({});
    };

    return (
        <div>
            <button
                onClick={() => setIsOpen(true)}
                className={`${className} inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200`}
            >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                {label}
            </button>
            <Modal isOpen={isOpen} onClose={handleClose} title="Tambah Service">
                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                            Nama Service
                        </label>
                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            type="text"
                            placeholder="Masukkan nama service"
                            className={`mt-1 block w-full border rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                                errors.name ? "border-red-500" : "border-gray-300"
                            }`}
                            required
                        />
                        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-800 mb-2">
                                Min Usage
                            </label>
                            <input
                                value={minUsage}
                                onChange={(e) => setMinUsage(Number(e.target.value) || 0)}
                                type="number"
                                min="0"
                                placeholder="0"
                                className={`mt-1 block w-full border rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                                    errors.minUsage ? "border-red-500" : "border-gray-300"
                                }`}
                                required
                            />
                            {errors.minUsage && <p className="mt-1 text-sm text-red-600">{errors.minUsage}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-800 mb-2">
                                Max Usage
                            </label>
                            <input
                                value={maxUsage}
                                onChange={(e) => setMaxUsage(Number(e.target.value) || 0)}
                                type="number"
                                min="0"
                                placeholder="0"
                                className={`mt-1 block w-full border rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                                    errors.maxUsage ? "border-red-500" : "border-gray-300"
                                }`}
                                required
                            />
                            {errors.maxUsage && <p className="mt-1 text-sm text-red-600">{errors.maxUsage}</p>}
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                            Price
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">Rp</span>
                            <input
                                value={price}
                                onChange={(e) => setPrice(Number(e.target.value) || 0)}
                                type="number"
                                min="0"
                                step="0.01"
                                placeholder="0.00"
                                className={`mt-1 block w-full pl-10 border rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                                    errors.price ? "border-red-500" : "border-gray-300"
                                }`}
                                required
                            />
                        </div>
                        {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price}</p>}
                    </div>
                    <div className="flex justify-end space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="px-4 py-2 bg-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors duration-200"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 inline-flex items-center"
                        >
                            {isLoading ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Menyimpan...
                                </>
                            ) : (
                                <>
                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    Simpan
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default FormAddService;
