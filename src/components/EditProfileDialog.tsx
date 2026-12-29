import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { UserProfile } from "@/lib/profile-api";

interface EditProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initial: UserProfile;
  onSave: (next: UserProfile) => Promise<boolean>;
}

const inputClass =
  "mt-1 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30";

const EditProfileDialog = ({ open, onOpenChange, initial, onSave }: EditProfileDialogProps) => {
  const [form, setForm] = useState<UserProfile>(initial);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(initial);
    }
  }, [open, initial]);

  const update = (key: keyof UserProfile, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    const ok = await onSave(form);
    setSaving(false);
    if (ok) onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-background border-border sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-bold uppercase tracking-wider text-foreground text-sm">
            Edit profile
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            Update the details shown on your Becoming You account.
          </DialogDescription>
        </DialogHeader>

        <form id="edit-profile-form" onSubmit={handleSubmit} className="space-y-4 py-2">
          <label className="block text-xs uppercase tracking-wider text-muted-foreground">
            First name
            <input
              type="text"
              value={form.firstName}
              onChange={(e) => update("firstName", e.target.value)}
              className={inputClass}
              required
            />
          </label>
          <label className="block text-xs uppercase tracking-wider text-muted-foreground">
            Last name
            <input
              type="text"
              value={form.lastName}
              onChange={(e) => update("lastName", e.target.value)}
              className={inputClass}
              required
            />
          </label>
          <label className="block text-xs uppercase tracking-wider text-muted-foreground">
            Practice type
            <select
              value={form.practiceType}
              onChange={(e) => update("practiceType", e.target.value)}
              className={inputClass}
            >
              <option value="">Select practice type</option>
              <option>Yoga</option>
              <option>Pilates</option>
              <option>Strength</option>
              <option>Meditation</option>
              <option>Mixed</option>
            </select>
          </label>
          <label className="block text-xs uppercase tracking-wider text-muted-foreground">
            Phone number
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              className={inputClass}
            />
          </label>
        </form>

        <DialogFooter className="gap-2">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="border border-border text-foreground bg-transparent py-2.5 px-5 rounded-lg font-medium uppercase tracking-widest text-xs hover:bg-muted transition-all"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="edit-profile-form"
            disabled={saving}
            className="border border-foreground bg-foreground text-background py-2.5 px-5 rounded-lg font-medium uppercase tracking-widest text-xs hover:opacity-90 transition-all inline-flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            Save changes
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditProfileDialog;
