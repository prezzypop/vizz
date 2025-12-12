/**
 * @iOSSafeApproach @BackgroundCamera
 * iOS-safe fallback implementation for background camera access
 * Since iOS restricts background camera access, use AVFoundation with proper checks
 */

import AVFoundation
import UIKit

class SafeCameraFallback: NSObject {
    static let shared = SafeCameraFallback()
    
    private var captureSession: AVCaptureSession?
    private var videoOutput: AVCaptureVideoDataOutput?
    private let sessionQueue = DispatchQueue(label: "com.app.camera.session")
    
    override private init() {
        super.init()
    }
    
    /**
     * Request camera access and start session if permitted
     * iOS will handle background access restrictions automatically
     */
    func requestCameraAccess(completion: @escaping (Bool) -> Void) {
        AVCaptureDevice.requestAccess(for: .video) { granted in
            DispatchQueue.main.async {
                if granted {
                    self.setupCaptureSession()
                }
                completion(granted)
            }
        }
    }
    
    /**
     * Setup capture session for camera access
     */
    private func setupCaptureSession() {
        sessionQueue.async { [weak self] in
            guard let self = self else { return }
            
            let session = AVCaptureSession()
            session.sessionPreset = .medium
            
            guard let camera = AVCaptureDevice.default(.builtInWideAngleCamera, for: .video, position: .back),
                  let input = try? AVCaptureDeviceInput(device: camera) else {
                return
            }
            
            if session.canAddInput(input) {
                session.addInput(input)
            }
            
            let output = AVCaptureVideoDataOutput()
            output.setSampleBufferDelegate(self, queue: self.sessionQueue)
            
            if session.canAddOutput(output) {
                session.addOutput(output)
            }
            
            self.captureSession = session
            session.startRunning()
        }
    }
    
    /**
     * Stop camera session
     */
    func stopCamera() {
        sessionQueue.async { [weak self] in
            self?.captureSession?.stopRunning()
            self?.captureSession = nil
        }
    }
    
    /**
     * Check if camera access is authorized
     */
    func isCameraAuthorized() -> Bool {
        return AVCaptureDevice.authorizationStatus(for: .video) == .authorized
    }
}

// MARK: - AVCaptureVideoDataOutputSampleBufferDelegate

extension SafeCameraFallback: AVCaptureVideoDataOutputSampleBufferDelegate {
    func captureOutput(_ output: AVCaptureOutput, 
                       didOutput sampleBuffer: CMSampleBuffer, 
                       from connection: AVCaptureConnection) {
        // Process video frames here
        // This runs on the sessionQueue
    }
}
