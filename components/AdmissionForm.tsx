import React, { useState } from 'react';
import { UserData } from './SignInButton';

interface AdmissionFormProps {
    userData: UserData;
    onGoBack: () => void;
}

const AdmissionForm: React.FC<AdmissionFormProps> = ({ userData, onGoBack }) => {
    const [formData, setFormData] = useState({
        course: '',
        candidateName: '',
        fatherName: '',
        motherName: '',
        sex: '',
        dob: '',
        dobInWords: '',
        postalAddress: '',
        postalDistt: '',
        postalState: '',
        postalPin: '',
        permanentAddress: '',
        permanentDistt: '',
        permanentState: '',
        permanentPin: '',
        email: '',
        nationality: 'Indian',
        category: '',
        academicRecords: [
            { exam: '', institution: '', board: '', year: '', marks: '', per: '', div: '' },
            { exam: '', institution: '', board: '', year: '', marks: '', per: '', div: '' },
        ]
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleAcademicChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const records = [...formData.academicRecords];
        (records[index] as any)[name] = value;
        setFormData(prev => ({ ...prev, academicRecords: records }));
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalData = { ...formData, mobile: userData.phone_no };
        console.log("Form Submitted Data:", JSON.stringify(finalData, null, 2));
        alert('Admission form submitted successfully! (Check browser console for data)');
    };

    return (
        <div className="animate-fade-in">
            <header className="text-center mb-6">
                <h1 className="text-xl md:text-2xl font-bold text-gray-900 uppercase">DR APJ ABDUL KALAM HOMEOPATHIC PHARMACY COLLEGE</h1>
                <p className="text-gray-500 text-sm">GHOGREKI, Distt. Saharanpur (Affiliated by NCVT Govt. of India)</p>
                <h2 className="text-lg md:text-xl font-semibold text-blue-600 mt-4 border-b-2 border-blue-600 inline-block pb-1">ADMISSION FORM</h2>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6 text-gray-700">
                <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-grow space-y-6">
                        {/* --- Course & Personal Details --- */}
                        <Section title="Personal Details">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <RadioGroup label="Course" name="course" options={['Electrician (2 Year Diploma)', 'HSI (Health & Sanitary Inspector 1 Year Diploma)']} value={formData.course} onChange={handleChange} />
                                <InputField label="Name of Candidate (Block Letters)" name="candidateName" value={formData.candidateName} onChange={handleChange} required />
                                <InputField label="Father's Name" name="fatherName" value={formData.fatherName} onChange={handleChange} required/>
                                <InputField label="Mother's Name" name="motherName" value={formData.motherName} onChange={handleChange} required/>
                                <RadioGroup label="Sex" name="sex" options={['Male', 'Female']} value={formData.sex} onChange={handleChange} />
                                <InputField label="Date of Birth (DD/MM/YYYY)" name="dob" value={formData.dob} onChange={handleChange} placeholder="DD/MM/YYYY" required/>
                                <InputField label="Date of Birth (In Words)" name="dobInWords" value={formData.dobInWords} onChange={handleChange} />
                                <InputField label="Nationality" name="nationality" value={formData.nationality} onChange={handleChange} />
                                <RadioGroup label="Category" name="category" options={['Gen', 'OBC', 'SC', 'ST', 'MIN']} value={formData.category} onChange={handleChange} />
                            </div>
                        </Section>
                    </div>
                    <div className="md:w-48 flex-shrink-0">
                        <label className="block text-sm font-medium text-gray-500 mb-1">Photograph</label>
                        <div className="h-48 w-full bg-gray-100 border-2 border-dashed border-gray-300 rounded-md flex items-center justify-center">
                            <span className="text-gray-400 text-center text-sm p-2">Affix your passport size photograph</span>
                        </div>
                    </div>
                </div>

                {/* --- Contact Details --- */}
                <Section title="Contact Details">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField label="Postal Address" name="postalAddress" value={formData.postalAddress} onChange={handleChange} wrapperClass="md:col-span-2" required/>
                        <InputField label="District" name="postalDistt" value={formData.postalDistt} onChange={handleChange} />
                        <InputField label="State" name="postalState" value={formData.postalState} onChange={handleChange} />
                        <InputField label="PIN" name="postalPin" value={formData.postalPin} onChange={handleChange} />

                        <InputField label="Permanent Address" name="permanentAddress" value={formData.permanentAddress} onChange={handleChange} wrapperClass="md:col-span-2" />
                        <InputField label="District" name="permanentDistt" value={formData.permanentDistt} onChange={handleChange} />
                        <InputField label="State" name="permanentState" value={formData.permanentState} onChange={handleChange} />
                        <InputField label="PIN" name="permanentPin" value={formData.permanentPin} onChange={handleChange} />

                        <InputField label="E-mail" name="email" value={formData.email} onChange={handleChange} type="email" />
                         <div>
                            <label className="block text-sm font-medium text-gray-600">Mobile No. (Verified)</label>
                            <div className="mt-1 flex items-center">
                                <input type="text" value={userData.phone_no} readOnly className="block w-full bg-gray-200 border-gray-300 rounded-md shadow-sm p-2 text-gray-700 cursor-not-allowed" />
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 text-green-500 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </Section>
                
                {/* --- Academic Qualification --- */}
                <Section title="Academic Qualification">
                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead className="bg-gray-200">
                                <tr>
                                    {['Exam Passed', 'Institution', 'Board/Univ.', 'Year', 'Marks Obt./Max.', 'Per.', 'Div.'].map(header => (
                                        <th key={header} className="px-2 py-2 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">{header}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="bg-white">
                                {formData.academicRecords.map((record, index) => (
                                    <tr key={index}>
                                        <td className="px-1 py-1"><input name="exam" value={record.exam} onChange={(e) => handleAcademicChange(index, e)} className="w-full bg-white border border-gray-300 rounded p-1 text-sm focus:ring-blue-500 focus:border-blue-500"/></td>
                                        <td className="px-1 py-1"><input name="institution" value={record.institution} onChange={(e) => handleAcademicChange(index, e)} className="w-full bg-white border border-gray-300 rounded p-1 text-sm focus:ring-blue-500 focus:border-blue-500"/></td>
                                        <td className="px-1 py-1"><input name="board" value={record.board} onChange={(e) => handleAcademicChange(index, e)} className="w-full bg-white border border-gray-300 rounded p-1 text-sm focus:ring-blue-500 focus:border-blue-500"/></td>
                                        <td className="px-1 py-1"><input name="year" value={record.year} onChange={(e) => handleAcademicChange(index, e)} className="w-20 bg-white border border-gray-300 rounded p-1 text-sm focus:ring-blue-500 focus:border-blue-500"/></td>
                                        <td className="px-1 py-1"><input name="marks" value={record.marks} onChange={(e) => handleAcademicChange(index, e)} className="w-24 bg-white border border-gray-300 rounded p-1 text-sm focus:ring-blue-500 focus:border-blue-500"/></td>
                                        <td className="px-1 py-1"><input name="per" value={record.per} onChange={(e) => handleAcademicChange(index, e)} className="w-16 bg-white border border-gray-300 rounded p-1 text-sm focus:ring-blue-500 focus:border-blue-500"/></td>
                                        <td className="px-1 py-1"><input name="div" value={record.div} onChange={(e) => handleAcademicChange(index, e)} className="w-16 bg-white border border-gray-300 rounded p-1 text-sm focus:ring-blue-500 focus:border-blue-500"/></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>

                {/* --- Declaration & Submission --- */}
                <Section title="Declaration">
                     <p className="text-sm text-gray-600 italic">
                        I hereby declare that I have understood the conditions of eligibility for the programme for which I seek admission. I fulfill the minimum eligibility criteria and I have provided necessary information in this regard. In the event of any information being found incorrect or misleading, my candidature shall be liable to be cancelled by the College at any time and I shall not be entitled to refund any fee submitted by me.
                    </p>
                </Section>

                <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
                     <button type="button" onClick={onGoBack} className="bg-white hover:bg-gray-100 text-gray-800 font-bold py-2 px-6 rounded-lg transition-colors border border-gray-300">Go Back</button>
                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors">Submit Application</button>
                </div>
            </form>
        </div>
    );
};

// Helper components to reduce repetition
const Section: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
    <section className="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <h3 className="text-md font-semibold mb-4 border-l-4 border-blue-500 pl-3">{title}</h3>
        <div className="space-y-4">{children}</div>
    </section>
);

const InputField = ({ label, name, value, onChange, type = 'text', placeholder = '', wrapperClass = '', required = false }: { label: string, name: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, type?: string, placeholder?: string, wrapperClass?: string, required?: boolean }) => (
    <div className={wrapperClass}>
        <label htmlFor={name} className="block text-sm font-medium text-gray-600">{label}</label>
        <input type={type} id={name} name={name} value={value} onChange={onChange} placeholder={placeholder} className="mt-1 block w-full bg-white border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500" required={required} />
    </div>
);

const RadioGroup = ({ label, name, options, value, onChange }: { label:string, name: string, options: string[], value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) => (
    <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-600 mb-2">{label}</label>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {options.map(option => (
                <label key={option} className="flex items-center cursor-pointer">
                    <input type="radio" name={name} value={option.split(' ')[0]} onChange={onChange} checked={value === option.split(' ')[0]} className="form-radio bg-gray-100 text-blue-600 focus:ring-blue-500"/>
                    <span className="ml-2 text-sm text-gray-700">{option}</span>
                </label>
            ))}
        </div>
    </div>
);

export default AdmissionForm;