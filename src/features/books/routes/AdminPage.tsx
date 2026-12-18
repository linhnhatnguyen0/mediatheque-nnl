import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "@/shared/ui/button.tsx";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog.tsx";
import { BookForm } from "../components/BookForm.tsx";

export default function AdminPage() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <section className="grid max-w-md gap-4">
      <h1>Administration</h1>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button>Nouveau livre</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nouveau livre</DialogTitle>
          </DialogHeader>
          <BookForm
            onCreated={(book) => {
              setOpen(false);
              void navigate(`/catalogue/${book.id}`);
            }}
          />
        </DialogContent>
      </Dialog>
    </section>
  );
}
