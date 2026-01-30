import React, { useState } from "react"
import { Helmet } from "react-helmet-async"
import { motion, AnimatePresence } from "framer-motion"
import { Play, X } from "lucide-react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { videos } from "@/data/videos"

const WorkPage = () => {
    const [selectedVideo, setSelectedVideo] = useState(null)

    return (
        <>
            <Helmet>
                <title>Selected Work | Imago Creative Studio</title>
                <meta name="description" content="Explore our portfolio of premium video edits, motion graphics, and visual design projects." />
            </Helmet>

            <Navbar />

            <main className="bg-imago-green min-h-screen">
                <section className="section pt-32 pb-20">
                    <div className="container-imago text-center max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <p className="subheading mb-6">Our Portfolio</p>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display text-imago-cream mb-8 leading-tight">
                                Visual stories that <br />
                                <span className="text-imago-gold italic">captivate.</span>
                            </h1>
                        </motion.div>
                    </div>
                </section>

                <section className="section bg-imago-charcoal py-20">
                    <div className="container-imago">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {videos.map((video, index) => (
                                <motion.div
                                    key={video.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    className="group relative cursor-pointer"
                                    onClick={() => setSelectedVideo(video)}
                                >
                                    <div className="aspect-video bg-imago-green/20 border border-white/5 overflow-hidden relative">
                                        {/* Video Preview - Muted autoplay for dynamic looks */}
                                        <video
                                            src={video.videoUrl}
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
                                            muted
                                            loop
                                            autoPlay
                                            playsInline
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-tr from-imago-charcoal to-transparent opacity-60 z-10" />

                                        {/* Play Button Overlay */}
                                        <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                            <div className="w-16 h-16 bg-imago-gold flex items-center justify-center rounded-full scale-90 group-hover:scale-100 transition-transform duration-500">
                                                <Play className="w-6 h-6 text-imago-charcoal fill-current" />
                                            </div>
                                        </div>

                                        {/* Info Overlay */}
                                        <div className="absolute bottom-6 left-6 z-20 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                            <p className="text-[10px] uppercase tracking-[0.4em] text-imago-gold mb-1">{video.category}</p>
                                            <h3 className="text-xl text-imago-cream">{video.title}</h3>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            {/* Video Modal */}
            <AnimatePresence>
                {selectedVideo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
                        onClick={() => setSelectedVideo(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            className="relative w-full max-w-5xl aspect-video"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedVideo(null)}
                                className="absolute -top-12 right-0 text-imago-cream hover:text-imago-gold transition-colors"
                            >
                                <X className="w-8 h-8" />
                            </button>

                            <video
                                src={selectedVideo.videoUrl}
                                className="w-full h-full border-2 border-imago-gold bg-black"
                                controls
                                autoPlay
                                preload="metadata"
                            />

                            {/* Video Info */}
                            <div className="absolute -bottom-16 left-0 text-imago-cream">
                                <p className="text-sm text-imago-gold uppercase tracking-widest mb-1">{selectedVideo.category}</p>
                                <h3 className="text-2xl font-display">{selectedVideo.title}</h3>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <Footer />
        </>
    )
}

export default WorkPage
