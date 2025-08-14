import { MountainIcon, Image as ImageIcon, FileText, Merge, Rows } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { ImageTools } from "@/components/image-tools";
import { PdfMergeTool } from "@/components/pdf-merge-tool";
import { PdfToImageTool } from "@/components/pdf-to-image-tool";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="flex items-center h-16 px-4 border-b shrink-0 md:px-6">
        <div className="flex items-center gap-2">
          <MountainIcon className="w-6 h-6 text-primary" />
          <h1 className="text-lg font-semibold text-foreground">OmniConvert</h1>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-8 lg:p-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Your All-in-One File Converter</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Batch resize images, merge PDFs, and convert PDFs to images with ease.
            </p>
          </div>
          <Card className="shadow-lg">
            <CardContent className="p-0">
              <Tabs defaultValue="image-tools" className="w-full">
                <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 rounded-t-lg rounded-b-none h-auto p-2 bg-muted/50">
                  <TabsTrigger value="image-tools" className="flex gap-2 items-center justify-center py-3 data-[state=active]:bg-background data-[state=active]:shadow-md">
                    <ImageIcon className="w-5 h-5" />
                    <span className="text-sm font-medium">Image Tools</span>
                  </TabsTrigger>
                  <TabsTrigger value="pdf-merge" className="flex gap-2 items-center justify-center py-3 data-[state=active]:bg-background data-[state=active]:shadow-md">
                    <Merge className="w-5 h-5" />
                    <span className="text-sm font-medium">Merge PDFs</span>
                  </TabsTrigger>
                  <TabsTrigger value="pdf-to-images" className="flex gap-2 items-center justify-center py-3 data-[state=active]:bg-background data-[state=active]:shadow-md">
                    <Rows className="w-5 h-5" />
                    <span className="text-sm font-medium">PDF to Images</span>
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="image-tools" className="p-6">
                  <ImageTools />
                </TabsContent>
                <TabsContent value="pdf-merge" className="p-6">
                  <PdfMergeTool />
                </TabsContent>
                <TabsContent value="pdf-to-images" className="p-6">
                  <PdfToImageTool />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </main>
      <footer className="flex items-center justify-center h-16 px-4 mt-auto border-t">
        <p className="text-sm text-muted-foreground">&copy; 2024 OmniConvert. All rights reserved.</p>
      </footer>
    </div>
  );
}
