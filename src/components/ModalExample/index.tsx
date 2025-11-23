import { useState } from "react";
import { Modal } from "../common";

/**
 * Example usage of the Modal component
 * This demonstrates different modal configurations
 */
export const ModalExample = () => {
    const [isBasicModalOpen, setIsBasicModalOpen] = useState(false);
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);

    return (
        <div className="p-6 space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Modal Examples</h2>

            {/* Basic Modal Example */}
            <div>
                <button
                    onClick={() => setIsBasicModalOpen(true)}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                >
                    Open Basic Modal
                </button>

                <Modal
                    isOpen={isBasicModalOpen}
                    onClose={() => setIsBasicModalOpen(false)}
                    title="Basic Modal"
                    size="md"
                >
                    <p className="text-slate-600">
                        This is a basic modal with a title and close button.
                        Press ESC or click outside to close.
                    </p>
                </Modal>
            </div>

            {/* Form Modal Example */}
            <div>
                <button
                    onClick={() => setIsFormModalOpen(true)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                >
                    Open Form Modal
                </button>

                <Modal
                    isOpen={isFormModalOpen}
                    onClose={() => setIsFormModalOpen(false)}
                    title="Add New Product"
                    size="lg"
                    footer={
                        <>
                            <button
                                onClick={() => setIsFormModalOpen(false)}
                                className="px-4 py-2 text-slate-700 hover:bg-slate-100 text-sm font-medium rounded-lg border border-slate-300 transition-colors duration-150"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    // Handle form submission
                                    setIsFormModalOpen(false);
                                }}
                                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                            >
                                Save Product
                            </button>
                        </>
                    }
                >
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Product Name
                            </label>
                            <input
                                type="text"
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-200 focus:border-slate-500 outline-none"
                                placeholder="Enter product name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Description
                            </label>
                            <textarea
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-200 focus:border-slate-500 outline-none"
                                rows={4}
                                placeholder="Enter product description"
                            />
                        </div>
                    </div>
                </Modal>
            </div>
        </div>
    );
};
