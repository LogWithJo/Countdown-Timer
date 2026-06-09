export function playNotificationSound() {
	const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
	const oscillator = audioContext.createOscillator();
	const gainNode = audioContext.createGain();

	oscillator.connect(gainNode);
	gainNode.connect(audioContext.destination);

	oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
	oscillator.frequency.setValueAtTime(1000, audioContext.currentTime + 0.1);

	gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
	gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

	oscillator.start(audioContext.currentTime);
	oscillator.stop(audioContext.currentTime + 0.5);

	setTimeout(() => {
		const osc2 = audioContext.createOscillator();
		const gain2 = audioContext.createGain();
		osc2.connect(gain2);
		gain2.connect(audioContext.destination);
		osc2.frequency.setValueAtTime(1200, audioContext.currentTime + 0.05);
		gain2.gain.setValueAtTime(0.3, audioContext.currentTime + 0.05);
		gain2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.55);
		osc2.start(audioContext.currentTime + 0.05);
		osc2.stop(audioContext.currentTime + 0.55);
	}, 600);
}
