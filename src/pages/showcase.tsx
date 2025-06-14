import Head from "next/head";
import { Inter } from "next/font/google";
import styles from "@/styles/Home.module.css";
import panelStyles from "@/styles/Panel.module.css";
import buttonStyles from "@/styles/Button.module.css";
import hudStyles from "@/styles/HUD.module.css";

const inter = Inter({ subsets: ["latin"] });

export default function Showcase() {
    return (
        <>
            <Head>
                <title>Gas Huffer - Design System Showcase</title>
                <meta name="description" content="Gas Huffer UI Design System Components" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.png" />
            </Head>
            <main className={`${styles.main} ${inter.className}`} style={{ 
                padding: '2rem', 
                maxWidth: '1200px', 
                margin: '0 auto',
                minHeight: '100vh',
                overflow: 'auto'
            }}>
                <div className="fadeIn">
                    <h1>Gas Huffer Design System</h1>
                    <p>A gothic horror-inspired UI system for the Gas Huffer game</p>

                    {/* Color Palette Section */}
                    <div className={panelStyles.panel}>
                        <h2>Color Palette</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                            <div>
                                <h3>Base Colors</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <div style={{ backgroundColor: 'var(--color-background)', padding: '1rem', border: '2px solid var(--color-black)' }}>
                                        Background (#241f2b)
                                    </div>
                                    <div style={{ backgroundColor: 'var(--color-panel)', padding: '1rem', border: '2px solid var(--color-black)' }}>
                                        Panel (#4b3d5c)
                                    </div>
                                    <div style={{ backgroundColor: 'var(--color-text)', color: 'var(--color-black)', padding: '1rem', border: '2px solid var(--color-black)' }}>
                                        Text (#e0d5c4)
                                    </div>
                                    <div style={{ backgroundColor: 'var(--color-disabled)', padding: '1rem', border: '2px solid var(--color-black)' }}>
                                        Disabled (#6f6a78)
                                    </div>
                                </div>
                            </div>
                            <div>
                                <h3>Accent Colors</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <div style={{ backgroundColor: 'var(--color-accent-blood)', padding: '1rem', border: '2px solid var(--color-black)' }}>
                                        Blood (#b11313)
                                    </div>
                                    <div style={{ backgroundColor: 'var(--color-accent-electric)', color: 'var(--color-black)', padding: '1rem', border: '2px solid var(--color-black)' }}>
                                        Electric (#3b84f1)
                                    </div>
                                    <div style={{ backgroundColor: 'var(--color-accent-toxic)', color: 'var(--color-black)', padding: '1rem', border: '2px solid var(--color-black)' }}>
                                        Toxic (#64ab3b)
                                    </div>
                                    <div style={{ backgroundColor: 'var(--color-accent-gold)', color: 'var(--color-black)', padding: '1rem', border: '2px solid var(--color-black)' }}>
                                        Gold (#ffc800)
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Typography Section */}
                    <div className={panelStyles.panel}>
                        <h2>Typography</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '1rem' }}>
                            <div>
                                <h3>Press Start 2P (Headings)</h3>
                                <h1>Heading 1</h1>
                                <h2>Heading 2</h2>
                                <h3>Heading 3</h3>
                            </div>
                            <div>
                                <h3>VT323 (Body Text)</h3>
                                <p>This is body text using VT323 font. It's designed to be highly readable and evoke the feeling of classic CRT monitors.</p>
                                <p>Perfect for UI elements, descriptions, and any text that needs to be easily readable.</p>
                            </div>
                        </div>
                    </div>

                    {/* Button Showcase */}
                    <div className={panelStyles.panel}>
                        <h2>Buttons</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                            <div>
                                <h3>Default Buttons</h3>
                                <button className={buttonStyles.button}>Default</button>
                                <button className={buttonStyles.button} disabled>Disabled</button>
                            </div>
                            <div>
                                <h3>Variant Buttons</h3>
                                <button className={buttonStyles.buttonPrimary}>Primary</button>
                                <button className={buttonStyles.buttonDanger}>Danger</button>
                                <button className={buttonStyles.buttonSuccess}>Success</button>
                                <button className={buttonStyles.buttonGold}>Gold</button>
                            </div>
                            <div>
                                <h3>Size Variants</h3>
                                <button className={buttonStyles.buttonSmall}>Small</button>
                                <button className={buttonStyles.button}>Normal</button>
                                <button className={buttonStyles.buttonLarge}>Large</button>
                            </div>
                        </div>
                    </div>

                    {/* Panel Showcase */}
                    <div className={panelStyles.panel}>
                        <h2>Panels</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                            <div className={panelStyles.panel}>
                                <h3>Default Panel</h3>
                                <p>This is a standard panel with default styling.</p>
                            </div>
                            <div className={panelStyles.panelPrimary}>
                                <h3>Primary Panel</h3>
                                <p>Electric blue border for important content.</p>
                            </div>
                            <div className={panelStyles.panelDanger}>
                                <h3>Danger Panel</h3>
                                <p>Blood red border for warnings and alerts.</p>
                            </div>
                            <div className={panelStyles.panelSuccess}>
                                <h3>Success Panel</h3>
                                <p>Toxic green border for positive feedback.</p>
                            </div>
                            <div className={panelStyles.panelGold}>
                                <h3>Gold Panel</h3>
                                <p>Golden border for special items and rewards.</p>
                            </div>
                        </div>
                    </div>

                    {/* HUD Components */}
                    <div className={panelStyles.panel}>
                        <h2>HUD Components</h2>
                        <div style={{ position: 'relative', height: '300px', backgroundColor: 'var(--color-background)', border: '4px solid var(--color-black)', margin: '1rem 0' }}>
                            <div className={hudStyles.hudContainer}>
                                <div className={hudStyles.hudPanel}>
                                    <div className={hudStyles.healthDisplay}>
                                        <div className={hudStyles.heartFull}></div>
                                        <div className={hudStyles.heartFull}></div>
                                        <div className={hudStyles.heartEmpty}></div>
                                    </div>
                                </div>
                                <div className={hudStyles.itemCounter}>
                                    <div className={hudStyles.itemIcon}></div>
                                    <span>5</span>
                                </div>
                                <div className={hudStyles.objectiveDisplay}>
                                    <p className={hudStyles.objectiveText}>Find the Broken Heart Piece</p>
                                </div>
                            </div>
                            <div className={hudStyles.miniMap}></div>
                        </div>
                        <p>Example HUD layout showing health hearts, item counter, objective text, and mini-map position.</p>
                    </div>

                    {/* Animations */}
                    <div className={panelStyles.panel}>
                        <h2>Animations</h2>
                        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', marginTop: '1rem' }}>
                            <div className="fadeIn">
                                <h3>Fade In</h3>
                                <p>Used for menu transitions</p>
                            </div>
                            <div className="pulse">
                                <h3>Pulse</h3>
                                <p>Used for important items</p>
                            </div>
                        </div>
                    </div>

                    {/* Usage Guidelines */}
                    <div className={panelStyles.panel}>
                        <h2>Usage Guidelines</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '1rem' }}>
                            <div>
                                <h3>Do's</h3>
                                <ul style={{ fontFamily: 'VT323', fontSize: '1.1rem', lineHeight: '1.6' }}>
                                    <li>Use consistent spacing with CSS variables</li>
                                    <li>Apply pixelated rendering to game assets</li>
                                    <li>Use appropriate color variants for context</li>
                                    <li>Keep animations fast and snappy</li>
                                    <li>Maintain high contrast for readability</li>
                                </ul>
                            </div>
                            <div>
                                <h3>Don'ts</h3>
                                <ul style={{ fontFamily: 'VT323', fontSize: '1.1rem', lineHeight: '1.6' }}>
                                    <li>Don't use smooth fonts for pixel art elements</li>
                                    <li>Don't mix color palettes from other themes</li>
                                    <li>Don't use slow or overly complex animations</li>
                                    <li>Don't ignore the established spacing scale</li>
                                    <li>Don't use low contrast color combinations</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                        <a href="/" className={buttonStyles.buttonPrimary}>Back to Game</a>
                    </div>
                </div>
            </main>
        </>
    );
}
