'use client';

import React, { useState } from 'react';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import toast, { Toaster } from 'react-hot-toast';
import Image from 'next/image';

const INITIAL_FORM_DATA = {
    name: '',
    email: '',
    whatsapp: '',
    mobile: '',
    productInterest: '',
    salesAgent: '',
    branchName: '',
    purchasedDone: false,
    followUpDate: '',
};

interface FormData {
    name: string;
    email: string;
    whatsapp: string;
    mobile: string;
    productInterest: string;
    salesAgent: string;
    branchName: string;
    purchasedDone: boolean;
    followUpDate: string;
}

const InputField = ({
    id,
    label,
    value,
    onChange,
    type = "text",
    required = true
}: {
    id: keyof FormData;
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    type?: string;
    required?: boolean
}) => (
    <div className="relative group">
        <input
            required={required}
            type={type}
            id={id}
            name={id}
            value={value}
            onChange={onChange}
            placeholder=" "
            className="peer w-full bg-transparent border-b border-zinc-300 pb-2 pt-6 text-lg font-light text-zinc-800 transition-all focus:border-primary focus:outline-none"
        />
        <label
            htmlFor={id}
            className="absolute left-0 top-6 text-lg font-light text-zinc-400 transition-all pointer-events-none peer-focus:top-0 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-zinc-500 uppercase tracking-widest"
        >
            {label}
        </label>
    </div>
);

const PhoneField = ({
    id,
    label,
    value,
    onChange
}: {
    id: keyof FormData;
    label: string;
    value: string;
    onChange: (phone: string) => void;
}) => (
    <div className="relative group">
        <label
            className="absolute left-0 top-0 text-xs font-light text-zinc-400 pointer-events-none uppercase tracking-widest"
        >
            {label}
        </label>
        <div className="pt-6 relative flex items-center min-h-[50px]">
            <PhoneInput
                defaultCountry="ae"
                value={value}
                onChange={onChange}
                inputClassName="!w-full !bg-transparent !border-0 !border-b !border-zinc-300 !pb-2 !pt-1 !text-lg !font-light !text-zinc-800 !transition-colors !focus:border-primary !outline-none !shadow-none !h-auto !px-0"
                className="!w-full !flex !items-end"
                countrySelectorStyleProps={{
                    buttonClassName: "!bg-transparent !border-0 !border-b !border-zinc-300 !h-auto !mb-0 !pb-2 !flex !items-center !justify-center !px-2 !hover:bg-transparent",
                    dropdownStyleProps: {
                        className: "!bg-white !border-zinc-200 !text-zinc-800",
                    },
                    dropdownArrowClassName: "!border-zinc-800",
                }}
            />
            <style jsx global>{`
                .react-international-phone-country-selector-dropdown {
                    background-color: white !important;
                    border-color: #e5e7eb !important;
                    color: #1f2937 !important;
                    z-index: 50 !important;
                }
                .react-international-phone-country-selector-dropdown__list-item:hover {
                    background-color: #f9fafb !important;
                }
                .react-international-phone-country-selector-dropdown__list-item--selected {
                    background-color: #f3f4f6 !important;
                }
                .react-international-phone-country-selector-dropdown__country-name {
                    color: #1f2937 !important;
                }
            `}</style>
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-zinc-300 group-focus-within:bg-primary transition-colors"></div>
        </div>
    </div>
);

const ClientForm = () => {
    const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target as HTMLInputElement;
        const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
        setFormData((prev) => ({ ...prev, [name]: val }));
    };

    const handlePhoneChange = (name: keyof FormData, value: string) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const bitrixData = {
                fields: {
                    TITLE: `New Lead: ${formData.name}`,
                    NAME: formData.name,
                    EMAIL: [{ VALUE: formData.email, VALUE_TYPE: "WORK" }],
                    PHONE: [{ VALUE: formData.whatsapp, VALUE_TYPE: "WORK" }],
                    "UF_CRM_1771913596965": formData.mobile,
                    "UF_CRM_1771913760672": formData.productInterest,
                    "UF_CRM_1771913894861": formData.salesAgent,
                    "UF_CRM_1771913776865": formData.branchName,
                    "UF_CRM_1771913936419": formData.followUpDate,
                    "UF_CRM_1771913991832": formData.purchasedDone ? 'Yes' : 'No',
                }
            };

            const response = await fetch('https://keen2.bitrix24.com/rest/16/r2j41pxfzdvcgmd6/crm.lead.add.json', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(bitrixData),
            });

            if (!response.ok) {
                throw new Error('Failed to submit to Bitrix24');
            }

            const result = await response.json();
            console.log('Bitrix24 Response:', result);
            toast.success('Data submitted successfully!');
            setFormData(INITIAL_FORM_DATA);
        } catch (error) {
            console.error('Error submitting form:', error);
            toast.error('Failed to submit data. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="animate-fade-in pt-6 pb-20 bg-[#f6f6f6] min-h-screen">
            <Toaster />

            <div className="flex flex-col items-center mb-2 pt-5">
                <Image src="/Asia-Final-logo-h2.png" alt="Logo" width={400} height={100} />
                <div className="w-20 h-[1px] bg-primary mb-12"></div>
                <h1 className="text-sm font-serif tracking-[0.5em] uppercase text-zinc-500">Client Information</h1>
            </div>

            <div className="max-w-xl mx-auto px-12 py-6 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] border border-zinc-100">
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                    <InputField id="name" label="Full Name" value={formData.name} onChange={handleChange} />
                    <InputField id="email" label="Email Address" type="email" value={formData.email} onChange={handleChange} />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <PhoneField id="whatsapp" label="Whatsapp" value={formData.whatsapp} onChange={(val) => handlePhoneChange('whatsapp', val)} />
                        <PhoneField id="mobile" label="Mobile Number" value={formData.mobile} onChange={(val) => handlePhoneChange('mobile', val)} />
                    </div>

                    <InputField id="productInterest" label="Product Interest" value={formData.productInterest} onChange={handleChange} />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <InputField id="salesAgent" label="Sales Agent" value={formData.salesAgent} onChange={handleChange} />
                        <InputField id="branchName" label="Branch Name" value={formData.branchName} onChange={handleChange} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-4">
                        <div className="flex items-center space-x-4 pt-6 pb-2 border-b border-zinc-300 h-[64px]">
                            <input
                                type="checkbox"
                                id="purchasedDone"
                                name="purchasedDone"
                                checked={formData.purchasedDone}
                                onChange={handleChange}
                                className="h-4 w-4 border-zinc-300 bg-transparent text-primary focus:ring-primary cursor-pointer accent-primary"
                            />
                            <label htmlFor="purchasedDone" className="text-xs uppercase tracking-widest text-zinc-500 cursor-pointer">
                                Purchased Done
                            </label>
                        </div>

                        <div className="relative group">
                            <input
                                required
                                type="date"
                                id="followUpDate"
                                name="followUpDate"
                                value={formData.followUpDate}
                                onChange={handleChange}
                                className="peer w-full bg-transparent border-b border-zinc-300 pb-2 pt-6 text-lg font-light text-zinc-800 transition-colors focus:border-primary focus:outline-none"
                            />
                            <label
                                htmlFor="followUpDate"
                                className="absolute left-0 top-0 text-[10px] uppercase tracking-[0.2em] font-light text-zinc-400"
                            >
                                Follow Up Date
                            </label>
                        </div>
                    </div>

                    <div className="pt-16 ">
                        <button
                            disabled={isSubmitting}
                            type="submit"
                            className="w-full bg-zinc-900 border border-zinc-900 py-4 text-[10px] font-bold uppercase tracking-[0.4em] text-white transition-all duration-500 hover:bg-transparent hover:text-zinc-900 disabled:opacity-50"
                        >
                            {isSubmitting ? 'Processing...' : 'Submit Entry'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ClientForm;
