import { Request, Response } from "express";
import { supabase } from '@config/supabase';
import { Notice } from "../../../types"; // make sure path to Notice type is correct

export class NoticeController {
  // ✅ Create a new notice
  static async createNotice(req: Request, res: Response): Promise<void> {
    try {
      const { title, content, priority, expires_at } = req.body as Notice;

      if (!title || !content) {
        res.status(400).json({ error: "Title and content are required" });
        return;
      }

      const notice: Partial<Notice> = {
        title,
        content,
        priority: priority || "normal",
        expires_at: expires_at ? new Date(expires_at) : undefined,

      };

      const { data, error } = await supabase
        .from("notices")
        .insert([notice])
        .select()
        .single();

      if (error) {
        console.error("Supabase insert error:", error);
        res.status(500).json({ error: "Failed to create notice" });
        return;
      }

      res.status(201).json(data);
    } catch (err) {
      console.error("Create notice error:", err);
      res.status(500).json({ error: "Server error" });
    }
  }

  // ✅ Get all active notices
  static async getAllNotices(req: Request, res: Response): Promise<void> {
    try {
      const { data, error } = await supabase
        .from("notices")
        .select("*")
        .or("expires_at.is.null,expires_at.gt.now()")
        .order("priority", { ascending: false })
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Supabase fetch error:", error);
        res.status(500).json({ error: "Failed to fetch notices" });
        return;
      }

      res.json(data);
    } catch (err) {
      console.error("Get notices error:", err);
      res.status(500).json({ error: "Server error" });
    }
  }

  // ✅ Update a notice by ID
  static async updateNotice(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const updates: Partial<Notice> = req.body;

      const { data, error } = await supabase
        .from("notices")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) {
        console.error("Supabase update error:", error);
        res.status(500).json({ error: "Failed to update notice" });
        return;
      }

      if (!data) {
        res.status(404).json({ error: "Notice not found" });
        return;
      }

      res.json(data);
    } catch (err) {
      console.error("Update notice error:", err);
      res.status(500).json({ error: "Server error" });
    }
  }

  // ✅ Delete a notice by ID
  static async deleteNotice(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const { error } = await supabase.from("notices").delete().eq("id", id);

      if (error) {
        console.error("Supabase delete error:", error);
        res.status(500).json({ error: "Failed to delete notice" });
        return;
      }

      res.json({ message: "Notice deleted successfully" });
    } catch (err) {
      console.error("Delete notice error:", err);
      res.status(500).json({ error: "Server error" });
    }
  }
}
