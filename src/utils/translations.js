export const translations = {
    tr: {
        seo: {
            title: "Chess Warmup — Ücretsiz Satranç Antrenmanı, Koordinat ve Taktik Isınma",
            description: "Satranç tahtası vizyonunu geliştir, koordinatları ezberle, tek hamlede mat bulmacaları çöz ve açılışları keşfet. Ücretsiz interaktif satranç antrenman aracı."
        },
        nav: {
            training: "Antrenman",
            openings: "Açılışlar",
            pieces: "Taş Rehberi",
            news: "Haberler",
            faq: "SSS",
            soundOn: "Sesi Kapat",
            soundOff: "Sesi Aç",
            boardTheme: "Tahta Teması",
            dailyStreak: "Günlük Seri"
        },
        header: {
            badge: "Ücretsiz İnteraktif Satranç Antrenörü",
            title: "Chess Warmup",
            subtitle: "Görmeyi öğrenin, düşünmeyi hızlandırın.",
            ctaHint: "Maç öncesi 60 saniyelik odaklanma ile tahta vizyonunu keskinleştir."
        },
        menu: {
            title: "Antrenman Modları",
            durationLabel: "Süre Seçimi",
            zenMode: "Süresiz",
            bestScore: "Rekor",
            modes: {
                color: {
                    title: "Renk Hafızası",
                    desc: "e4 Beyaz mı Siyah mı? Refleksini ölç.",
                    tag: "Vizyon"
                },
                coordinate: {
                    title: "Koordinat Bulucu",
                    desc: "Tahtada f7'ye anında tıkla!",
                    tag: "Hız"
                },
                piece_move: {
                    title: "Taş Hareketi",
                    desc: "Notasyona göre taşı doğru kareye götür.",
                    tag: "Notasyon"
                },
                blind: {
                    title: "Hayalet Mod",
                    desc: "Koordinatlar gizli, içgüdülerini kullan.",
                    tag: "Körleme"
                },
                mate_in_1: {
                    title: "Tek Hamlede Mat",
                    desc: "Klasik mat kalıplarını tek hamlede bul!",
                    tag: "Taktik"
                },
                knight_path: {
                    title: "Atın Turu",
                    desc: "Atı hedef kareye en kısa hamleyle ulaştır!",
                    tag: "Hesaplama"
                },
                hanging_piece: {
                    title: "Boştaki Taş",
                    desc: "Rakibin korumasız (boşta) taşını anında yakala!",
                    tag: "Tehdit"
                }
            },
            why: "Neden Çalışmalı?",
            history: "Son Antrenmanlar",
            clearHistory: "Temizle",
            heatmap: "Performans Isı Haritası",
            heatmapHint: "Karelerin üzerine gelerek başarı oranını gör",
            stats: {
                sessions: "Oturum",
                accuracy: "İsabet",
                bestStreak: "Günlük Seri"
            },
            table: {
                mode: "Mod",
                score: "Skor",
                acc: "İsabet"
            },
            legend: {
                error: "Hata",
                neutral: "Veri Yok",
                success: "Başarı"
            }
        },
        downloadReport: "Performans Raporunu İndir (PNG)",
        game: {
            score: "SKOR",
            target: "HEDEF",
            time: "SÜRE",
            accuracy: "İSABET",
            questionColor: "Bu kare hangi renk?",
            streak: "Seri!",
            whiteToMove: "Beyaz Oynar — 1 Hamlede Mat",
            blackToMove: "Siyah Oynar — 1 Hamlede Mat",
            mateHint: "Önce taşı, sonra mat karesini seç",
            shortcutsColor: "Kısayollar: ← Siyah • → Beyaz • Esc Çıkış",
            shortcutsBoard: "Kısayollar: F Tahtayı Çevir • Esc Çıkış",
            endSession: "Bitir",
            buttons: {
                black: "SİYAH",
                white: "BEYAZ",
                flip: "Tahtayı Çevir"
            },
            controls: {
                quit: "ÇIKIŞ",
                color: "RENK",
                coord: "KOORD",
                moves: "HAMLE",
                blind: "HAYALET",
                mate: "MAT-1",
                knight: "AT TURU",
                hanging: "TEHDİT"
            },
            knightPrompt: "Atı en az {moves} hamlede {target} karesine götür",
            knightMovesLeft: "Hamle",
            hangingWhiteToMove: "Beyaz Oynar — Boştaki Siyah Taşa Tıkla",
            hangingBlackToMove: "Siyah Oynar — Boştaki Beyaz Taşa Tıkla",
            hangingHint: "Rakibin korumasız ve alınabilir taşına doğrudan tıkla",
            blindActive: "Hayalet Mod Aktif",
            warning: "* Mod değişimi veya erken çıkış yapıldığında skor kaydedilmez."
        },
        gameOver: {
            title: "Antrenman Tamamlandı!",
            newRecord: "Yeni Kişisel Rekor!",
            totalScore: "Toplam Skor",
            accuracy: "İsabet Oranı",
            correct: "Doğru",
            wrong: "Yanlış",
            bestStreak: "En İyi Seri",
            sessionHeatmap: "Bu Oturumun Isı Haritası",
            menuBtn: "Menüye Dön",
            replayBtn: "Tekrar Oyna"
        },
        faq: {
            title: "Satranç Görselleştirme & Sıkça Sorulan Sorular",
            items: [
                {
                    q: "Satranç tahtası koordinatlarını çalışmak neden önemlidir?",
                    a: "Koordinatları düşünmeden tanımak; açılış teorilerini, kitap analizlerini ve maç sonrası motor değerlendirmelerini çok daha hızlı kavramanızı sağlar. Hamle hesaplarken zihinsel yorgunluğu azaltır."
                },
                {
                    q: "Maç öncesi nasıl bir ısınma rutini uygulamalıyım?",
                    a: "Dereceli (Blitz/Rapid) maçlara başlamadan önce 1 dakika Renk Hafızası veya Koordinat Bulucu, ardından 1 dakika Tek Hamlede Mat çalışmak taktik uyanıklığınızı zirveye taşır ve erken hataları (blunder) önler."
                },
                {
                    q: "Hayalet Mod (Körleme) kimler için uygundur?",
                    a: "Tahtadaki harf ve rakamlar olmadan kare bulmak, zihinsel tahta haritanızı (board visualization) güçlendirir. Özellikle 1200+ ELO seviyesinden ustalık seviyesine çıkmak isteyen oyuncular için idealdir."
                },
                {
                    q: "Verilerim ve rekorlarım nerede saklanıyor?",
                    a: "Chess Warmup tamamen ücretsizdir ve hesap gerektirmez. Tüm kişisel rekorlarınız, ısı haritanız ve günlük seriniz güvenli şekilde kendi tarayıcınızda (LocalStorage) saklanır."
                }
            ]
        },
        footer: {
            desc: "Günlük satranç görselleştirme, koordinat hızı, taktik ısınma ve açılış antrenmanı platformu. Tahtaya hakim ol, hesaplama hızını artır.",
            modesTitle: "Antrenman Modları",
            exploreTitle: "Keşfet",
            rights: "Tüm hakları saklıdır."
        },
        daily: {
            badge: "Günlük Meydan Okuma",
            title: "Günün Satranç Isınması",
            desc: "Bugün herkesle aynı 15 vizyon + 5 mat-1 sorusunu çöz, emoji sonucunu paylaş!",
            startBtn: "Günlük Meydan Okumayı Başlat",
            replayBtn: "Tekrar Çöz (Alıştırma)",
            completedBadge: "Bugün Tamamlandı",
            questionLabel: "Soru",
            shareBtn: "Sonucu Kopyala (Emoji Grid)",
            copiedBtn: "Panoya Kopyalandı!",
            resultTitle: "Günlük Meydan Okuma Bitti!",
            stages: {
                color: "Renk Hafızası",
                coordinate: "Koordinat Bulucu",
                piece_move: "Taş Hareketi",
                mate_in_1: "Tek Hamlede Mat"
            }
        },
        profile: {
            title: "Oyuncu Profili & ELO",
            eloLabel: "Isınma ELO",
            nextRank: "Sonraki Unvan",
            maxRank: "Zirve Unvan: Büyükusta!",
            badgesTitle: "Başarım Rozetleri",
            unlocked: "Açıldı",
            locked: "Kilitli"
        }
    },
    en: {
        seo: {
            title: "Chess Warmup — Free Chess Vision, Coordinates & Tactical Trainer",
            description: "Sharpen your chess board vision, memorize coordinates, solve mate-in-1 puzzles, and explore openings. Free interactive chess warmup tool."
        },
        nav: {
            training: "Training",
            openings: "Openings",
            pieces: "Piece Guide",
            news: "News",
            faq: "FAQ",
            soundOn: "Mute Sound",
            soundOff: "Enable Sound",
            boardTheme: "Board Theme",
            dailyStreak: "Daily Streak"
        },
        header: {
            badge: "Free Interactive Chess Trainer",
            title: "Chess Warmup",
            subtitle: "Learn to see, speed up thinking.",
            ctaHint: "Sharpen your board vision with a 60-second pre-game warmup."
        },
        menu: {
            title: "Training Modes",
            durationLabel: "Time Control",
            zenMode: "Zen",
            bestScore: "Best",
            modes: {
                color: {
                    title: "Color Memory",
                    desc: "Is e4 Light or Dark? Test your reflex.",
                    tag: "Vision"
                },
                coordinate: {
                    title: "Coordinate Finder",
                    desc: "Click f7 on the board as fast as you can!",
                    tag: "Speed"
                },
                piece_move: {
                    title: "Piece Movement",
                    desc: "Move the piece to the target notation.",
                    tag: "Notation"
                },
                blind: {
                    title: "Ghost Mode",
                    desc: "Hidden labels — trust your board instinct.",
                    tag: "Blindfold"
                },
                mate_in_1: {
                    title: "Mate in 1",
                    desc: "Spot classic checkmate patterns instantly!",
                    tag: "Tactics"
                },
                knight_path: {
                    title: "Knight Path",
                    desc: "Guide the Knight to the target in minimum moves!",
                    tag: "Calculation"
                },
                hanging_piece: {
                    title: "Hanging Piece",
                    desc: "Spot the undefended enemy piece before it's too late!",
                    tag: "Blunder Check"
                }
            },
            why: "Why Practice?",
            history: "Recent Sessions",
            clearHistory: "Clear",
            heatmap: "Performance Heatmap",
            heatmapHint: "Hover any square to inspect accuracy",
            stats: {
                sessions: "Sessions",
                accuracy: "Accuracy",
                bestStreak: "Day Streak"
            },
            table: {
                mode: "Mode",
                score: "Score",
                acc: "Acc."
            },
            legend: {
                error: "Miss",
                neutral: "No Data",
                success: "Hit"
            }
        },
        downloadReport: "Download Performance Report (PNG)",
        game: {
            score: "SCORE",
            target: "TARGET",
            time: "TIME",
            accuracy: "ACC",
            questionColor: "What color is this square?",
            streak: "Streak!",
            whiteToMove: "White to Move — Mate in 1",
            blackToMove: "Black to Move — Mate in 1",
            mateHint: "Select a piece, then click the checkmate square",
            shortcutsColor: "Shortcuts: ← Black • → White • Esc Quit",
            shortcutsBoard: "Shortcuts: F Flip Board • Esc Quit",
            endSession: "Finish",
            buttons: {
                black: "BLACK",
                white: "WHITE",
                flip: "Flip Board"
            },
            controls: {
                quit: "QUIT",
                color: "COLOR",
                coord: "COORD",
                moves: "MOVES",
                blind: "GHOST",
                mate: "MATE-1",
                knight: "KNIGHT",
                hanging: "HANGING"
            },
            knightPrompt: "Move Knight to {target} in {moves} moves",
            knightMovesLeft: "Moves",
            hangingWhiteToMove: "White to Move — Click the Hanging Black Piece",
            hangingBlackToMove: "Black to Move — Click the Hanging White Piece",
            hangingHint: "Click directly on the opponent's undefended capturable piece",
            blindActive: "Ghost Mode Active",
            warning: "* Score is not saved when switching modes or quitting early."
        },
        gameOver: {
            title: "Warmup Complete!",
            newRecord: "New Personal Best!",
            totalScore: "Total Score",
            accuracy: "Accuracy",
            correct: "Correct",
            wrong: "Missed",
            bestStreak: "Best Streak",
            sessionHeatmap: "Session Heatmap",
            menuBtn: "Back to Menu",
            replayBtn: "Play Again"
        },
        faq: {
            title: "Chess Visualization & Frequently Asked Questions",
            items: [
                {
                    q: "Why is practicing chess board coordinates important?",
                    a: "Instant coordinate recognition helps you read chess books, follow opening theory, and calculate variations faster with lower mental overhead during real games."
                },
                {
                    q: "What is the ideal pre-game chess warmup routine?",
                    a: "Spending 1 minute on Coordinate Finder or Color Memory followed by 1 minute of Mate-in-1 tactical warmup before rated Blitz or Rapid games significantly reduces early blunders."
                },
                {
                    q: "Who should use Ghost Mode (Blindfold coordinates)?",
                    a: "Finding squares without rank and file labels builds an internal mental map of the 64 squares — essential for players aiming to climb beyond 1200 ELO and improve calculation depth."
                },
                {
                    q: "Where are my stats and personal bests stored?",
                    a: "Chess Warmup is 100% free and requires no signup. Your session history, heatmap, daily streak, and personal bests are stored privately in your browser's LocalStorage."
                }
            ]
        },
        footer: {
            desc: "Your daily destination for chess visualization, coordinate speed, tactical warmup, and opening mastery. Own the board and sharpen your calculation.",
            modesTitle: "Training Modes",
            exploreTitle: "Explore",
            rights: "All rights reserved."
        },
        daily: {
            badge: "Daily Challenge",
            title: "Today's Chess Warmup",
            desc: "Solve the same 15 vision + 5 mate-in-1 challenges as everyone today and share your emoji grid!",
            startBtn: "Start Daily Challenge",
            replayBtn: "Replay (Practice)",
            completedBadge: "Completed Today",
            questionLabel: "Question",
            shareBtn: "Copy Shareable Grid",
            copiedBtn: "Copied to Clipboard!",
            resultTitle: "Daily Challenge Complete!",
            stages: {
                color: "Color Memory",
                coordinate: "Coordinate Finder",
                piece_move: "Piece Movement",
                mate_in_1: "Mate in 1"
            }
        },
        profile: {
            title: "Player Rank & ELO",
            eloLabel: "Warmup ELO",
            nextRank: "Next Title",
            maxRank: "Peak Title: Grandmaster!",
            badgesTitle: "Achievement Badges",
            unlocked: "Unlocked",
            locked: "Locked"
        }
    }
};
