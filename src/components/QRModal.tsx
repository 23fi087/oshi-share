import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Copy, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import QRCode from "qrcode";

interface QRModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  profileUrl: string;
  userName: string;
}

export function QRModal({ open, onOpenChange, profileUrl, userName }: QRModalProps) {
  const [qrDataURL, setQrDataURL] = useState<string>("");
  const { toast } = useToast();

  useEffect(() => {
    if (open && profileUrl) {
      generateQR();
    }
  }, [open, profileUrl]);

  const generateQR = async () => {
    try {
      const url = await QRCode.toDataURL(profileUrl, {
        width: 300,
        margin: 2,
        color: {
          dark: "#1a1a1a",
          light: "#ffffff",
        },
      });
      setQrDataURL(url);
    } catch (error) {
      console.error("QRコード生成エラー:", error);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(profileUrl);
      toast({
        title: "URLをコピーしました",
        description: "クリップボードにURLが保存されました",
      });
    } catch (error) {
      toast({
        title: "コピーに失敗しました",
        variant: "destructive",
      });
    }
  };

  const downloadQR = () => {
    if (!qrDataURL) return;
    
    const link = document.createElement("a");
    link.download = `${userName}_qr.png`;
    link.href = qrDataURL;
    link.click();
    
    toast({
      title: "QRコードをダウンロードしました",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">プロフィールを共有</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {qrDataURL && (
            <div className="flex justify-center">
              <div className="bg-white p-4 rounded-lg shadow-md">
                <img src={qrDataURL} alt="QR Code" className="w-48 h-48" />
              </div>
            </div>
          )}
          
          <div className="space-y-2">
            <div className="text-sm text-muted-foreground text-center">
              または URLを直接共有
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 p-2 bg-muted rounded text-sm font-mono truncate">
                {profileUrl}
              </div>
              <Button size="sm" onClick={copyToClipboard}>
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button onClick={downloadQR} className="flex-1" disabled={!qrDataURL}>
              <Download className="w-4 h-4 mr-2" />
              QRダウンロード
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}