import { useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Volume2 } from "lucide-react";

// 五十音 (Gojuon) - Basic kana
const kanaRows = [
    {
        row: 'a', chars: [
            { h: 'あ', k: 'ア', r: 'a', audio: '' },
            { h: 'い', k: 'イ', r: 'i', audio: '' },
            { h: 'う', k: 'ウ', r: 'u', audio: '' },
            { h: 'え', k: 'エ', r: 'e', audio: '' },
            { h: 'お', k: 'オ', r: 'o', audio: '' }
        ]
    },
    {
        row: 'ka', chars: [
            { h: 'か', k: 'カ', r: 'ka', audio: '' },
            { h: 'き', k: 'キ', r: 'ki', audio: '' },
            { h: 'く', k: 'ク', r: 'ku', audio: '' },
            { h: 'け', k: 'ケ', r: 'ke', audio: '' },
            { h: 'こ', k: 'コ', r: 'ko', audio: '' }
        ]
    },
    {
        row: 'sa', chars: [
            { h: 'さ', k: 'サ', r: 'sa', audio: '' },
            { h: 'し', k: 'シ', r: 'shi', audio: '' },
            { h: 'す', k: 'ス', r: 'su', audio: '' },
            { h: 'せ', k: 'セ', r: 'se', audio: '' },
            { h: 'そ', k: 'ソ', r: 'so', audio: '' }
        ]
    },
    {
        row: 'ta', chars: [
            { h: 'た', k: 'タ', r: 'ta', audio: '' },
            { h: 'ち', k: 'チ', r: 'chi', audio: '' },
            { h: 'つ', k: 'ツ', r: 'tsu', audio: '' },
            { h: 'て', k: 'テ', r: 'te', audio: '' },
            { h: 'と', k: 'ト', r: 'to', audio: '' }
        ]
    },
    {
        row: 'na', chars: [
            { h: 'な', k: 'ナ', r: 'na', audio: '' },
            { h: 'に', k: 'ニ', r: 'ni', audio: '' },
            { h: 'ぬ', k: 'ヌ', r: 'nu', audio: '' },
            { h: 'ね', k: 'ネ', r: 'ne', audio: '' },
            { h: 'の', k: 'ノ', r: 'no', audio: '' }
        ]
    },
    {
        row: 'ha', chars: [
            { h: 'は', k: 'ハ', r: 'ha', audio: '' },
            { h: 'ひ', k: 'ヒ', r: 'hi', audio: '' },
            { h: 'ふ', k: 'フ', r: 'fu', audio: '' },
            { h: 'へ', k: 'ヘ', r: 'he', audio: '' },
            { h: 'ほ', k: 'ホ', r: 'ho', audio: '' }
        ]
    },
    {
        row: 'ma', chars: [
            { h: 'ま', k: 'マ', r: 'ma', audio: '' },
            { h: 'み', k: 'ミ', r: 'mi', audio: '' },
            { h: 'む', k: 'ム', r: 'mu', audio: '' },
            { h: 'め', k: 'メ', r: 'me', audio: '' },
            { h: 'も', k: 'モ', r: 'mo', audio: '' }
        ]
    },
    {
        row: 'ya', chars: [
            { h: 'や', k: 'ヤ', r: 'ya', audio: '' },
            { h: '', k: '', r: '', audio: '' },
            { h: 'ゆ', k: 'ユ', r: 'yu', audio: '' },
            { h: '', k: '', r: '', audio: '' },
            { h: 'よ', k: 'ヨ', r: 'yo', audio: '' }
        ]
    },
    {
        row: 'ra', chars: [
            { h: 'ら', k: 'ラ', r: 'ra', audio: '' },
            { h: 'り', k: 'リ', r: 'ri', audio: '' },
            { h: 'る', k: 'ル', r: 'ru', audio: '' },
            { h: 'れ', k: 'レ', r: 're', audio: '' },
            { h: 'ろ', k: 'ロ', r: 'ro', audio: '' }
        ]
    },
    {
        row: 'wa', chars: [
            { h: 'わ', k: 'ワ', r: 'wa', audio: '' },
            { h: '', k: '', r: '', audio: '' },
            { h: '', k: '', r: '', audio: '' },
            { h: '', k: '', r: '', audio: '' },
            { h: 'を', k: 'ヲ', r: 'wo', audio: '' }
        ]
    },
    {
        row: 'n', chars: [
            { h: 'ん', k: 'ン', r: 'n', audio: '' },
            { h: '', k: '', r: '', audio: '' },
            { h: '', k: '', r: '', audio: '' },
            { h: '', k: '', r: '', audio: '' },
            { h: '', k: '', r: '', audio: '' }
        ]
    }
];

// 浊音 (Dakuon) - Voiced consonants
const dakuonRows = [
    {
        row: 'ga', chars: [
            { h: 'が', k: 'ガ', r: 'ga', audio: '' },
            { h: 'ぎ', k: 'ギ', r: 'gi', audio: '' },
            { h: 'ぐ', k: 'グ', r: 'gu', audio: '' },
            { h: 'げ', k: 'ゲ', r: 'ge', audio: '' },
            { h: 'ご', k: 'ゴ', r: 'go', audio: '' }
        ]
    },
    {
        row: 'za', chars: [
            { h: 'ざ', k: 'ザ', r: 'za', audio: '' },
            { h: 'じ', k: 'ジ', r: 'ji', audio: '' },
            { h: 'ず', k: 'ズ', r: 'zu', audio: '' },
            { h: 'ぜ', k: 'ゼ', r: 'ze', audio: '' },
            { h: 'ぞ', k: 'ゾ', r: 'zo', audio: '' }
        ]
    },
    {
        row: 'da', chars: [
            { h: 'だ', k: 'ダ', r: 'da', audio: '' },
            { h: 'ぢ', k: 'ヂ', r: 'ji', audio: '' },
            { h: 'づ', k: 'ヅ', r: 'zu', audio: '' },
            { h: 'で', k: 'デ', r: 'de', audio: '' },
            { h: 'ど', k: 'ド', r: 'do', audio: '' }
        ]
    },
    {
        row: 'ba', chars: [
            { h: 'ば', k: 'バ', r: 'ba', audio: '' },
            { h: 'び', k: 'ビ', r: 'bi', audio: '' },
            { h: 'ぶ', k: 'ブ', r: 'bu', audio: '' },
            { h: 'べ', k: 'ベ', r: 'be', audio: '' },
            { h: 'ぼ', k: 'ボ', r: 'bo', audio: '' }
        ]
    }
];

// 半浊音 (Handakuon) - Semi-voiced consonants
const handakuonRows = [
    {
        row: 'pa', chars: [
            { h: 'ぱ', k: 'パ', r: 'pa', audio: '' },
            { h: 'ぴ', k: 'ピ', r: 'pi', audio: '' },
            { h: 'ぷ', k: 'プ', r: 'pu', audio: '' },
            { h: 'ぺ', k: 'ペ', r: 'pe', audio: '' },
            { h: 'ぽ', k: 'ポ', r: 'po', audio: '' }
        ]
    }
];

// 拗音 (Youon) - Contracted sounds
const youonRows = [
    {
        row: 'kya', chars: [
            { h: 'きゃ', k: 'キャ', r: 'kya', audio: '' },
            { h: 'きゅ', k: 'キュ', r: 'kyu', audio: '' },
            { h: 'きょ', k: 'キョ', r: 'kyo', audio: '' }
        ]
    },
    {
        row: 'sha', chars: [
            { h: 'しゃ', k: 'シャ', r: 'sha', audio: '' },
            { h: 'しゅ', k: 'シュ', r: 'shu', audio: '' },
            { h: 'しょ', k: 'ショ', r: 'sho', audio: '' }
        ]
    },
    {
        row: 'cha', chars: [
            { h: 'ちゃ', k: 'チャ', r: 'cha', audio: '' },
            { h: 'ちゅ', k: 'チュ', r: 'chu', audio: '' },
            { h: 'ちょ', k: 'チョ', r: 'cho', audio: '' }
        ]
    },
    {
        row: 'nya', chars: [
            { h: 'にゃ', k: 'ニャ', r: 'nya', audio: '' },
            { h: 'にゅ', k: 'ニュ', r: 'nyu', audio: '' },
            { h: 'にょ', k: 'ニョ', r: 'nyo', audio: '' }
        ]
    },
    {
        row: 'hya', chars: [
            { h: 'ひゃ', k: 'ヒャ', r: 'hya', audio: '' },
            { h: 'ひゅ', k: 'ヒュ', r: 'hyu', audio: '' },
            { h: 'ひょ', k: 'ヒョ', r: 'hyo', audio: '' }
        ]
    },
    {
        row: 'mya', chars: [
            { h: 'みゃ', k: 'ミャ', r: 'mya', audio: '' },
            { h: 'みゅ', k: 'ミュ', r: 'myu', audio: '' },
            { h: 'みょ', k: 'ミョ', r: 'myo', audio: '' }
        ]
    },
    {
        row: 'rya', chars: [
            { h: 'りゃ', k: 'リャ', r: 'rya', audio: '' },
            { h: 'りゅ', k: 'リュ', r: 'ryu', audio: '' },
            { h: 'りょ', k: 'リョ', r: 'ryo', audio: '' }
        ]
    },
    {
        row: 'gya', chars: [
            { h: 'ぎゃ', k: 'ギャ', r: 'gya', audio: '' },
            { h: 'ぎゅ', k: 'ギュ', r: 'gyu', audio: '' },
            { h: 'ぎょ', k: 'ギョ', r: 'gyo', audio: '' }
        ]
    },
    {
        row: 'ja', chars: [
            { h: 'じゃ', k: 'ジャ', r: 'ja', audio: '' },
            { h: 'じゅ', k: 'ジュ', r: 'ju', audio: '' },
            { h: 'じょ', k: 'ジョ', r: 'jo', audio: '' }
        ]
    },
    {
        row: 'bya', chars: [
            { h: 'びゃ', k: 'ビャ', r: 'bya', audio: '' },
            { h: 'びゅ', k: 'ビュ', r: 'byu', audio: '' },
            { h: 'びょ', k: 'ビョ', r: 'byo', audio: '' }
        ]
    },
    {
        row: 'pya', chars: [
            { h: 'ぴゃ', k: 'ピャ', r: 'pya', audio: '' },
            { h: 'ぴゅ', k: 'ピュ', r: 'pyu', audio: '' },
            { h: 'ぴょ', k: 'ピョ', r: 'pyo', audio: '' }
        ]
    }
];

// Grid component for 5-column layout (gojuon, dakuon, handakuon)
const KanaGrid = ({ rows, type, onPlay }: { rows: typeof kanaRows, type: 'h' | 'k', onPlay: (url: string) => void }) => (
    <div className="space-y-4">
        {rows.map((row) => (
            <div key={row.row} className="grid grid-cols-5 gap-4">
                {row.chars.map((char, index) => (
                    char.r ? (
                        <Card
                            key={`${row.row}-${index}`}
                            className="aspect-square flex flex-col items-center justify-center hover:bg-primary/5 cursor-pointer transition-colors relative group"
                            onClick={() => onPlay(char.audio)}
                        >
                            <span className="text-3xl font-bold mb-1">{type === 'h' ? char.h : char.k}</span>
                            <span className="text-sm text-muted-foreground">{char.r}</span>
                            <Button variant="ghost" size="icon" className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 h-6 w-6">
                                <Volume2 className="h-3 w-3" />
                            </Button>
                        </Card>
                    ) : (
                        <div key={`${row.row}-${index}`} className="aspect-square" />
                    )
                ))}
            </div>
        ))}
    </div>
);

// Grid component for 3-column layout (youon)
const YouonGrid = ({ rows, type, onPlay }: { rows: typeof youonRows, type: 'h' | 'k', onPlay: (url: string) => void }) => (
    <div className="space-y-4">
        {rows.map((row) => (
            <div key={row.row} className="grid grid-cols-3 gap-4">
                {row.chars.map((char, index) => (
                    <Card
                        key={`${row.row}-${index}`}
                        className="aspect-square flex flex-col items-center justify-center hover:bg-primary/5 cursor-pointer transition-colors relative group"
                        onClick={() => onPlay(char.audio)}
                    >
                        <span className="text-3xl font-bold mb-1">{type === 'h' ? char.h : char.k}</span>
                        <span className="text-sm text-muted-foreground">{char.r}</span>
                        <Button variant="ghost" size="icon" className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 h-6 w-6">
                            <Volume2 className="h-3 w-3" />
                        </Button>
                    </Card>
                ))}
            </div>
        ))}
    </div>
);

// Section title component
const SectionTitle = ({ title }: { title: string }) => (
    <h3 className="text-lg font-semibold text-gray-800 mb-4 mt-8 border-b pb-2">{title}</h3>
);

export function KanaChart() {
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const playAudio = (url: string) => {
        if (!url) {
            return;
        }
        if (audioRef.current) {
            audioRef.current.src = url;
            // eslint-disable-next-line no-console
            audioRef.current.play().catch(e => console.error("Audio play failed:", e));
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto py-6">
            <audio ref={audioRef} className="hidden" />
            <Tabs defaultValue="hiragana" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-8">
                    <TabsTrigger value="hiragana">平假名 (Hiragana)</TabsTrigger>
                    <TabsTrigger value="katakana">片假名 (Katakana)</TabsTrigger>
                </TabsList>
                <TabsContent value="hiragana">
                    <SectionTitle title="五十音 (Gojuon)" />
                    <KanaGrid rows={kanaRows} type="h" onPlay={playAudio} />

                    <SectionTitle title="浊音 (Dakuon)" />
                    <KanaGrid rows={dakuonRows} type="h" onPlay={playAudio} />

                    <SectionTitle title="半浊音 (Handakuon)" />
                    <KanaGrid rows={handakuonRows} type="h" onPlay={playAudio} />

                    <SectionTitle title="拗音 (Youon)" />
                    <YouonGrid rows={youonRows} type="h" onPlay={playAudio} />
                </TabsContent>
                <TabsContent value="katakana">
                    <SectionTitle title="五十音 (Gojuon)" />
                    <KanaGrid rows={kanaRows} type="k" onPlay={playAudio} />

                    <SectionTitle title="浊音 (Dakuon)" />
                    <KanaGrid rows={dakuonRows} type="k" onPlay={playAudio} />

                    <SectionTitle title="半浊音 (Handakuon)" />
                    <KanaGrid rows={handakuonRows} type="k" onPlay={playAudio} />

                    <SectionTitle title="拗音 (Youon)" />
                    <YouonGrid rows={youonRows} type="k" onPlay={playAudio} />
                </TabsContent>
            </Tabs>
        </div>
    );
}
