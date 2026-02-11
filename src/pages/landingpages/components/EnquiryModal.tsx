import React from 'react';
import { Controller } from "react-hook-form";
import { Button } from "../../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogClose,
} from "../../../components/ui/dialog";
import { Input } from "../../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { X } from "lucide-react";
import { FaUser, FaEnvelope, FaPhone, FaCreditCard } from "react-icons/fa";

export interface EnquiryFormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
  plan: string;
}

interface EnquiryModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  /** Form submit handler (receives the form event; parent typically passes react-hook-form's handleSubmit(callback)). */
  onSubmit: React.FormEventHandler<HTMLFormElement>;
  isSubmitting: boolean;
  control: any;
  register: any;
  errors: any;
}

const EnquiryModal: React.FC<EnquiryModalProps> = ({ 
  isOpen, 
  onOpenChange, 
  onSubmit, 
  isSubmitting,
  control,
  register,
  errors
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] max-w-md bg-[#0f0a15]/95 backdrop-blur-3xl border border-purple-500/20 text-white p-0 rounded-3xl shadow-[0_0_100px_rgba(168,85,247,0.2)] overflow-hidden gap-0 ring-1 ring-white/10">
        
        {/* Header */}
        <div className="relative p-8 pb-4 bg-gradient-to-b from-purple-500/10 to-transparent">
          <div className="absolute top-0 right-0 p-4">
              <DialogClose className="text-gray-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-2 rounded-full">
              <X size={16} />
              </DialogClose>
          </div>
          <DialogTitle className="text-2xl font-bold tracking-tight mb-1">
            Connect with Us
          </DialogTitle>
          <p className="text-gray-400 text-xs">
              Secure your spot in the beta program.
          </p>
        </div>

        <form className="px-8 pb-8 space-y-5" onSubmit={onSubmit}>
          
          <div className="space-y-4">
            {/* Name Field */}
            <div className="group relative">
              <div className="absolute left-4 top-3.5 text-gray-500 group-focus-within:text-purple-400 transition-colors pointer-events-none">
                  <FaUser size={14} />
              </div>
              <Input
                  {...register("name", { required: true })}
                  className="pl-10 bg-black/40 border-white/10 text-white focus:border-purple-500/50 focus:ring-purple-500/20 h-11 rounded-xl text-sm placeholder:text-gray-600 transition-all"
                  placeholder="Full Name"
              />
              {errors.name && <span className="text-red-400 text-[10px] ml-1">Required</span>}
            </div>

            {/* Email Field */}
            <div className="group relative">
              <div className="absolute left-4 top-3.5 text-gray-500 group-focus-within:text-purple-400 transition-colors pointer-events-none">
                  <FaEnvelope size={14} />
              </div>
              <Input
                  {...register("email", { required: true })}
                  className="pl-10 bg-black/40 border-white/10 text-white focus:border-purple-500/50 focus:ring-purple-500/20 h-11 rounded-xl text-sm placeholder:text-gray-600 transition-all"
                  placeholder="Email Address"
              />
              {errors.email && <span className="text-red-400 text-[10px] ml-1">Required</span>}
            </div>

            {/* Phone Field */}
            <div className="group relative">
              <div className="absolute left-4 top-3.5 text-gray-500 group-focus-within:text-purple-400 transition-colors pointer-events-none">
                  <FaPhone size={14} />
              </div>
              <Input
                  {...register("phone", {
                      required: "Required",
                      pattern: {
                          value: /^\+?[0-9\s-()]{10,}$/,
                          message: "Invalid phone number"
                      }
                  })}
                  className="pl-10 bg-black/40 border-white/10 text-white focus:border-purple-500/50 focus:ring-purple-500/20 h-11 rounded-xl text-sm placeholder:text-gray-600 transition-all"
                  placeholder="Phone Number"
              />
              {errors.phone && <span className="text-red-400 text-[10px] ml-1">{errors.phone.message}</span>}
            </div>

            {/* Plan Selection */}
            <div className="group relative">
               <div className="absolute left-4 top-3.5 text-gray-500 z-10 group-focus-within:text-purple-400 transition-colors pointer-events-none">
                  <FaCreditCard size={14} />
              </div>
              <Controller
                  name="plan"
                  control={control}
                  rules={{ required: true }}
                  render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="pl-10 bg-black/40 border-white/10 text-white focus:border-purple-500/50 focus:ring-purple-500/20 h-11 rounded-xl text-sm transition-all">
                      <SelectValue placeholder="Select Plan" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a1425] border-purple-500/20 text-white shadow-xl">
                      <SelectItem value="monthly" className="focus:bg-purple-500/20 focus:text-purple-300 cursor-pointer text-sm">Monthly ($49)</SelectItem>
                      <SelectItem value="quarterly" className="focus:bg-purple-500/20 focus:text-purple-300 cursor-pointer text-sm">Quarterly ($129)</SelectItem>
                      <SelectItem value="lifetime" className="focus:bg-purple-500/20 focus:text-purple-300 cursor-pointer text-sm">Lifetime ($499)</SelectItem>
                      </SelectContent>
                  </Select>
                  )}
              />
              {errors.plan && <span className="text-red-400 text-[10px] ml-1">Required</span>}
            </div>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-white text-black hover:bg-gray-200 font-bold py-6 text-base rounded-xl shadow-lg transition-all duration-300 transform hover:scale-[1.02] mt-2"
          >
            {isSubmitting ? "Processing..." : "Continue"}
          </Button>
          
          <p className="text-center text-[10px] text-gray-600">
              No credit card required for initial inquiry.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EnquiryModal;
