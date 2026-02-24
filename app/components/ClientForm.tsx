'use client';

import React, { useState } from 'react';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import toast, { Toaster } from 'react-hot-toast';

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
            className="peer w-full bg-transparent border-b border-zinc-800 pb-2 pt-6 text-xl font-light text-white transition-all focus:border-white focus:outline-none"
        />
        <label
            htmlFor={id}
            className="absolute left-0 top-6 text-xl font-light text-zinc-600 transition-all pointer-events-none peer-focus:top-0 peer-focus:text-xs peer-focus:text-zinc-400 peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-zinc-400"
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
            className="absolute left-0 top-0 text-xs font-light text-zinc-400 pointer-events-none"
        >
            {label}
        </label>
        <div className="pt-6 relative flex items-center min-h-[50px]">
            <PhoneInput
                defaultCountry="ae"
                value={value}
                onChange={onChange}
                inputClassName="!w-full !bg-transparent !border-0 !border-b !border-zinc-800 !pb-2 !pt-1 !text-xl !font-light !text-white !transition-colors !focus:border-white !outline-none !shadow-none !h-auto !px-0"
                className="!w-full !flex !items-end"
                countrySelectorStyleProps={{
                    buttonClassName: "!bg-transparent !border-0 !border-b !border-zinc-800 !h-auto !mb-0 !pb-2 !flex !items-center !justify-center !px-2 !hover:bg-transparent",
                    dropdownStyleProps: {
                        className: "!bg-zinc-900 !border-zinc-800 !text-white",
                    },
                    dropdownArrowClassName: "!border-white",
                }}
            />
            <style jsx global>{`
                .react-international-phone-country-selector-dropdown {
                    background-color: #18181b !important;
                    border-color: #27272a !important;
                    color: white !important;
                    z-index: 50 !important;
                }
                .react-international-phone-country-selector-dropdown__list-item:hover {
                    background-color: #27272a !important;
                }
                .react-international-phone-country-selector-dropdown__list-item--selected {
                    background-color: #3f3f46 !important;
                }
            `}</style>
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-zinc-800 group-focus-within:bg-white transition-colors"></div>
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
        <div className="animate-fade-in pt-6 pb-20">
            <Toaster />
            <h1 className="text-4xl font-light text-center tracking-tight text-white mb-16">Client Information</h1>

            <form onSubmit={handleSubmit} className="space-y-6 text-left">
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
                    <div className="flex items-center space-x-4 pt-6 pb-2 border-b border-zinc-800 h-[64px]">
                        <input
                            type="checkbox"
                            id="purchasedDone"
                            name="purchasedDone"
                            checked={formData.purchasedDone}
                            onChange={handleChange}
                            className="h-5 w-5 rounded border-zinc-800 bg-transparent text-white focus:ring-zinc-900 cursor-pointer"
                        />
                        <label htmlFor="purchasedDone" className="text-xl font-light text-zinc-600 cursor-pointer">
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
                            className="peer w-full bg-transparent border-b border-zinc-800 pb-2 pt-6 text-xl font-light text-white transition-colors focus:border-white focus:outline-none [color-scheme:dark]"
                        />
                        <label
                            htmlFor="followUpDate"
                            className="absolute left-0 top-0 text-xs font-light text-zinc-400"
                        >
                            Follow Up Date
                        </label>
                    </div>
                </div>

                <div className="pt-16 pb-20">
                    <button
                        disabled={isSubmitting}
                        type="submit"
                        className="w-full border border-white bg-white py-4 text-sm font-bold uppercase tracking-widest text-black rounded-full transition-all duration-300 hover:bg-transparent hover:text-white disabled:opacity-50"
                    >
                        {isSubmitting ? 'Saving...' : 'Submit Data'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ClientForm;
