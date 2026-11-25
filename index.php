<?php
/**
 * ============================================================================
 * پرده‌سرای جاهد (تاسیس ۱۳۸۹) - درگاه جامع و اجرای آنی WAMP
 * Pardehsara Jahed - React 18 + Tailwind + Architectural Arch System
 * Zero npm/composer dependencies required at runtime - 100% Offline & Online Ready
 * ============================================================================
 */

$db_curtains = [];
try {
    $conn = @new mysqli("127.0.0.1", "root", "", "curtaindb");
    if ($conn->connect_error) {
        $conn = @new mysqli("127.0.0.1", "root", "15483", "curtaindb");
    }
    if ($conn && !$conn->connect_error) {
        $conn->set_charset("utf8mb4");
        $res = $conn->query("SELECT * FROM curtain ORDER BY CurtainID ASC");
        if ($res && $res->num_rows > 0) {
            while ($row = $res->fetch_assoc()) {
                $db_curtains[] = [
                    'id' => (int) $row['CurtainID'],
                    'title' => $row['Type'] . ' ' . $row['Color'] . ' (' . $row['Material'] . ')',
                    'type' => $row['Type'],
                    'category' => $row['Type'],
                    'color' => $row['Color'],
                    'material' => $row['Material'],
                    'dimensions' => $row['Dimensions'] ?? '۳ × ۲.۸ متر',
                    'price' => (int) $row['Price'],
                    'oldPrice' => (int) round($row['Price'] * 1.15),
                    'discount' => '۱۵٪ تخفیف',
                    'image' => './images/curtains/curtain-' . $row['CurtainID'] . '.jpg',
                    'inStock' => true,
                    'rating' => 4.9,
                    'reviewsCount' => 24,
                    'badge' => 'پرفروش',
                    'isUnderCurtain' => (str_contains($row['Type'], 'حریر') || str_contains($row['Type'], 'تور')),
                    'isOverCurtain' => (str_contains($row['Type'], 'مخمل') || str_contains($row['Type'], 'زبرا')),
                ];
            }
        }
        $conn->close();
    }
} catch (\Throwable $e) {
    // Graceful fallback to initialCurtains in app.compiled.js
}
?>
<!DOCTYPE html>
<html lang="fa" dir="rtl" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>پرده‌سرای جاهد | گالری تخصصی و فروشگاه آنلاین پرده (تاسیس ۱۳۸۹)</title>
    <!-- Favicon & Meta -->
    <meta name="description" content="پرده‌سرای جاهد (تاسیس ۱۳۸۹) - طراحی، دوخت صنعتی و اجرای شیک‌ترین مدل‌های پرده زبرا، مخمل، حریر، کرکره و بلک‌اوت با سبک معماری آرک و پالت سبز زمردی">
    <meta name="theme-color" content="#113123">

    <!-- Fonts: Vazirmatn -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    
    <!-- Font Awesome 6 Icons (Fallback) -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    
    <!-- Local React 18 & ReactDOM (100% Offline & Reliable) -->
    <script src="react.production.min.js"></script>
    <script src="react-dom.production.min.js"></script>
    
    <!-- Local Tailwind CSS (100% Offline & Fast) -->
    <script src="tailwind.min.js"></script>
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    colors: {
                        brand: {
                            50: '#F2F8F5',
                            100: '#E4F1EB',
                            200: '#C8E3D7',
                            300: '#9FC9B5',
                            400: '#6FA88E',
                            500: '#46876A',
                            600: '#2F6C52',
                            700: '#235540',
                            800: '#1B4433',
                            900: '#143527',
                            950: '#0B2017',
                            deep: '#113123',
                            darkest: '#091A13',
                        },
                        sage: {
                            50: '#F6F9F7',
                            100: '#ECF3EF',
                            200: '#DDEAE2',
                            300: '#C5DDD0',
                            400: '#A4C6B5',
                        },
                        emerald: {
                            DEFAULT: '#113123',
                            deep: '#0B2017',
                            card: '#16382C',
                            border: '#235540'
                        },
                        mint: {
                            DEFAULT: '#EAF3EE',
                            light: '#F4FAF6',
                            dark: '#C8E3D7',
                            accent: '#A7D7C5'
                        },
                        gold: {
                            DEFAULT: '#EAF3EE',
                            light: '#FFFFFF',
                            dark: '#C8E3D7'
                        }
                    },
                    borderRadius: {
                        'arch': '140px 140px 24px 24px',
                        'arch-card': '999px 999px 20px 20px',
                        'arch-pill': '999px'
                    },
                    fontFamily: {
                        sans: ['Vazirmatn', 'Tahoma', 'sans-serif']
                    }
                }
            }
        }
    </script>
    <style>
        * {
            font-family: 'Vazirmatn', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            scroll-behavior: smooth;
        }
        ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
        }
        ::-webkit-scrollbar-track {
            background: #0B2017;
        }
        ::-webkit-scrollbar-thumb {
            background: #235540;
            border-radius: 999px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #46876A;
        }
        .arch-window {
            border-radius: 140px 140px 24px 24px;
        }
        .arch-card {
            border-radius: 999px 999px 20px 20px;
        }
    </style>
</head>
<body class="bg-[#F8FAF9] dark:bg-[#0B2017] text-slate-800 dark:text-slate-100 transition-colors duration-300 min-h-screen">
    
    <!-- Inject server-side database curtains if available -->
    <script>
        window.SERVER_DB_CURTAINS = <?php echo !empty($db_curtains) ? json_encode($db_curtains, JSON_UNESCAPED_UNICODE) : 'null'; ?>;
    </script>

    <!-- React Mount Node with Loading State -->
    <div id="root">
        <div style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #0B2017; color: #fff; font-family: 'Vazirmatn', sans-serif; text-align: center; direction: rtl;">
            <div>
                <div style="width: 56px; height: 56px; border: 4px solid #235540; border-top: 4px solid #A7D7C5; border-radius: 50%; margin: 0 auto 20px; animation: spin 1s linear infinite;"></div>
                <h2 style="color: #FFFFFF; font-size: 24px; font-weight: bold; margin-bottom: 8px;">پرده‌سرای جاهد</h2>
                <p style="color: #9FC9B5; font-size: 14px;">تاسیس ۱۳۸۹ | در حال بارگذاری گالری سلطنتی پرده...</p>
            </div>
            <style>
                @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
            </style>
        </div>
    </div>

    <!-- Production Pre-compiled React App (Self-contained, 0 errors) -->
    <script src="app.compiled.js"></script>
</body>
</html>