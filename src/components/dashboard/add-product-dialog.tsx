"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PlusCircle, Loader2, Sparkles } from "lucide-react";
import { useToast } from '@/hooks/use-toast';
import { generateProductDescription } from '@/ai/flows/generate-product-description';

export function AddProductDialog() {
  const [open, setOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerateDescription = async () => {
    setIsGenerating(true);
    try {
      // In a real app, you'd get these values from form state
      const keywords = (document.getElementById('keywords') as HTMLInputElement)?.value;
      const attributes = (document.getElementById('attributes') as HTMLInputElement)?.value;

      if (!keywords || !attributes) {
        toast({
          variant: "destructive",
          title: "Missing Information",
          description: "Please provide keywords and attributes to generate a description.",
        });
        return;
      }
      
      const result = await generateProductDescription({ keywords, attributes });
      const descriptionTextarea = document.getElementById('description') as HTMLTextAreaElement;
      if(descriptionTextarea) {
        descriptionTextarea.value = result.description;
      }
       toast({
        title: "Description Generated!",
        description: "The AI-powered description has been added.",
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not generate a description. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="h-8 gap-1">
          <PlusCircle className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            Add Product
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Add New Product</DialogTitle>
          <DialogDescription>
            Fill in the details below to add a new product to your inventory.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input id="name" placeholder="e.g. Wireless Headphones" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Category
            </Label>
            <Input id="category" placeholder="e.g. Electronics" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="price" className="text-right">
              Price
            </Label>
            <Input id="price" type="number" placeholder="99.99" className="col-span-3" />
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="quantity" className="text-right">
              Quantity
            </Label>
            <Input id="quantity" type="number" placeholder="25" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="keywords" className="text-right pt-2">
              AI Keywords
            </Label>
            <div className='col-span-3'>
              <Input id="keywords" placeholder="e.g. noise-cancelling, bluetooth, long battery" />
               <p className="text-xs text-muted-foreground mt-1">Keywords to generate a description.</p>
            </div>
          </div>
           <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="attributes" className="text-right pt-2">
              AI Attributes
            </Label>
            <div className="col-span-3">
              <Input id="attributes" placeholder="e.g. color: black, weight: 250g" />
              <p className="text-xs text-muted-foreground mt-1">Product features for the AI.</p>
            </div>
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="description" className="text-right pt-2">
              Description
            </Label>
            <div className="col-span-3">
              <Textarea id="description" placeholder="A compelling product description..." />
              <Button
                size="sm"
                variant="outline"
                className="mt-2"
                onClick={handleGenerateDescription}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Generate with AI
              </Button>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button type="submit">Save Product</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
