"use client";
import axios from "axios";
import React, { createContext, useEffect, useState } from "react";
import { toast, Toaster } from "sonner";

export interface AdminProps {
  name: string;
  username: string;
  email: string;
  adminType: string;
  displayPicture: string;
  createdAt: Date;
  updatedAt: Date;
}
export interface adminContextProps {
  admin: AdminProps | null;
  setAdmin: React.Dispatch<React.SetStateAction<AdminProps | null>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}
export const AdminContext = createContext<adminContextProps | null>(null);
export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const backendUri = process.env.NEXT_PUBLIC_BACKEND_URI;
  const [loading, setLoading] = useState<boolean>(true);
  const [admin, setAdmin] = useState<AdminProps | null>(null);

  useEffect(() => {
    let active = true;

    const fetchAdmin = async () => {
      setLoading(true);

      try {
        if (!backendUri) {
          throw new Error("Backend URL is not configured");
        }

        // Call the actual Express backend directly.
        // The backend must verify the admin JWT and role.
        const { data } = await axios.get(`${backendUri}/api/admin`, {
          withCredentials: true,
        });

        if (!active) return;

        if (data.success && data.admin) {
          const adminData = data.admin;

          setAdmin({
            name: adminData.name,
            username: adminData.username,
            email: adminData.email,
            adminType: adminData.adminType,
            displayPicture: adminData.displayPicture,
            createdAt: adminData.createdAt,
            updatedAt: adminData.updatedAt,
          });
        } else {
          setAdmin(null);
        }
      } catch (error) {
        if (!active) return;

        setAdmin(null);

        if (axios.isAxiosError(error)) {
          if (error.response?.status !== 401) {
            console.error(
              "Admin session error:",
              error.response?.data ?? error.message,
            );
          }
        } else {
          console.error("Admin session error:", error);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchAdmin();

    return () => {
      active = false;
    };
  }, [backendUri]);

  return (
    <AdminContext.Provider value={{ admin, setAdmin, loading, setLoading }}>
      {children}
    </AdminContext.Provider>
  );
};
