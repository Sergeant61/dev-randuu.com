import { BrowserQRCodeReader, type IScannerControls } from '@zxing/browser'

export interface QRScannerConfig {
  videoElement: HTMLVideoElement
  onRead: (qrText: string) => void
  onError?: (error: string) => void
  scanInterval?: number // ms between scans
  pauseAfterRead?: number // ms to pause after reading
}

export class QRScanner {
  private codeReader: BrowserQRCodeReader | null = null
  private isScanning = false
  private isPaused = false
  private hasError = false
  private videoElement: HTMLVideoElement
  private controls: IScannerControls | null = null
  private torchEnabled = false
  private onRead: (qrText: string) => void
  private onError?: (error: string) => void

  constructor(config: QRScannerConfig) {
    this.videoElement = config.videoElement
    this.onRead = config.onRead
    this.onError = config.onError
  }

  async start(): Promise<void> {
    if (this.isScanning) return

    try {
      this.hasError = false
      this.isPaused = false

      // Initialize code reader if not already done
      if (!this.codeReader) {
        this.codeReader = new BrowserQRCodeReader()
      }

      // Check if camera is available
      const devices = await BrowserQRCodeReader.listVideoInputDevices()
      if (devices.length === 0) {
        throw new Error('Kamera bulunamadı. Lütfen cihazınızda kamera olduğundan emin olun.')
      }

      // Start camera stream
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      })

      this.videoElement.srcObject = stream
      this.videoElement.autoplay = true

      // Wait for video to be ready
      await new Promise<void>((resolve) => {
        const onLoadedMetadata = () => {
          this.videoElement.removeEventListener('loadedmetadata', onLoadedMetadata)
          resolve()
        }
        this.videoElement.addEventListener('loadedmetadata', onLoadedMetadata)
      })

      await this.videoElement.play()
      this.isScanning = true
      await this.startScanning()
    } catch (err: any) {
      this.hasError = true
      const errorMessage = err.message || 'Kamera başlatılamadı. Lütfen cihazınızın kamerasının başka bir uygulama tarafından kullanılmadığından emin olun.'
      this.onError?.(errorMessage)
      throw new Error(errorMessage)
    }
  }

  pause(): void {
    if (!this.isScanning) return

    this.isPaused = true
    // The continuous scanning will check isPaused state
  }

  resume(): void {
    if (!this.isScanning || !this.isPaused) return

    setTimeout(() => {
      this.isPaused = false
    }, 200)
  }

  async stop(): Promise<void> {
    this.isScanning = false
    this.isPaused = false
    this.hasError = false

    if (this.codeReader) {
      this.codeReader = null
      this.controls?.stop()
      this.controls = null
    }

    if (this.videoElement) {
      this.videoElement.pause()
      if (this.videoElement.srcObject) {
        const stream = this.videoElement.srcObject as MediaStream
        stream.getTracks().forEach((track) => track.stop())
        this.videoElement.srcObject = null
      }
    }

    try {
      const devices = await navigator.mediaDevices.enumerateDevices()
      console.log('Available devices:', devices)
    } catch (e) {
      console.log('Error enumerating devices:', e)
    }
  }

  private async startScanning(): Promise<void> {
    if (!this.isScanning || this.isPaused || !this.codeReader) return

    try {
      // Start continuous scanning with callback
      this.controls = await this.codeReader.decodeFromVideoDevice(undefined, this.videoElement, (result, _err) => {
        // Skip processing if paused
        if (this.isPaused) return

        if (result) {
          console.log('QR Code detected:', result.getText())

          // Pause scanning after reading
          this.pause()

          // Call the onRead callback
          this.onRead(result.getText())
        }
      })
    } catch (err: any) {
      console.error('Failed to start QR scanning:', err)
    }
  }

  // Getters for state
  get scanning(): boolean {
    return this.isScanning
  }

  get paused(): boolean {
    return this.isPaused
  }

  get error(): boolean {
    return this.hasError
  }
}
