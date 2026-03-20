/**
 * Bharat Mirror - Custom Form Handlers
 * 
 * INSTALLATION INSTRUCTIONS:
 * 1. Go to WordPress Admin > Appearance > Theme File Editor
 * 2. Select "functions.php" from the right sidebar
 * 3. Paste this ENTIRE code at the bottom of the file
 * 4. Click "Update File"
 * 
 * OR use WPCode plugin:
 * 1. Install "WPCode" plugin (free)
 * 2. Go to Code Snippets > Add Snippet
 * 3. Choose "PHP Snippet"
 * 4. Paste this code and activate
 */

// ============================================
// 1. Newsletter Subscription Handler
// ============================================

// Add CORS headers for frontend communication
add_action('rest_api_init', function() {
    remove_filter('rest_pre_serve_request', 'rest_send_cors_headers');
    add_filter('rest_pre_serve_request', function($value) {
        header('Access-Control-Allow-Origin: *');
        header('Access-Control-Allow-Methods: POST, GET, OPTIONS, PUT, DELETE');
        header('Access-Control-Allow-Credentials: true');
        header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
        return $value;
    });
}, 15);

add_action('rest_api_init', function () {
    register_rest_route('bm/v1', '/subscribe', array(
        'methods' => 'POST',
        'callback' => 'bm_handle_newsletter_subscription',
        'permission_callback' => '__return_true',
    ));
});

function bm_handle_newsletter_subscription($request) {
    $email = sanitize_email($request->get_param('email'));
    
    if (!is_email($email)) {
        return new WP_Error('invalid_email', 'Invalid email address', array('status' => 400));
    }
    
    // Check if email already exists
    global $wpdb;
    $table_name = $wpdb->prefix . 'bm_subscribers';
    
    // Create table if it doesn't exist
    $charset_collate = $wpdb->get_charset_collate();
    $sql = "CREATE TABLE IF NOT EXISTS $table_name (
        id mediumint(9) NOT NULL AUTO_INCREMENT,
        email varchar(100) NOT NULL,
        subscribed_date datetime DEFAULT CURRENT_TIMESTAMP NOT NULL,
        status varchar(20) DEFAULT 'active' NOT NULL,
        PRIMARY KEY  (id),
        UNIQUE KEY email (email)
    ) $charset_collate;";
    
    require_once(ABSPATH . 'wp-admin/includes/upgrade.php');
    dbDelta($sql);
    
    // Insert subscriber
    $existing = $wpdb->get_var($wpdb->prepare(
        "SELECT COUNT(*) FROM $table_name WHERE email = %s",
        $email
    ));
    
    if ($existing > 0) {
        return array(
            'success' => true,
            'message' => 'You are already subscribed!'
        );
    }
    
    $inserted = $wpdb->insert(
        $table_name,
        array(
            'email' => $email,
            'subscribed_date' => current_time('mysql'),
            'status' => 'active'
        )
    );
    
    if ($inserted) {
        // Save to Flamingo if plugin is active
        if (class_exists('Flamingo_Inbound_Message')) {
            Flamingo_Inbound_Message::add(array(
                'channel' => 'newsletter-subscription',
                'subject' => 'Newsletter Subscription',
                'from' => $email,
                'from_email' => $email,
                'fields' => array('email' => $email),
                'meta' => array('subscribed_date' => current_time('mysql'))
            ));
        }
        
        // EMAIL NOTIFICATION DISABLED - Check Flamingo or Form Submissions menu instead
        // If you want email notifications, uncomment below:
        /*
        $admin_email = get_option('admin_email');
        $subject = '📧 New Newsletter Subscriber - The Bharat Mirror';
        $message = "New subscriber:\n\n";
        $message .= "Email: $email\n";
        $message .= "Date: " . current_time('mysql') . "\n\n";
        $message .= "View all subscribers in WordPress Admin.";
        wp_mail($admin_email, $subject, $message);
        */
        
        return array(
            'success' => true,
            'message' => 'Successfully subscribed!'
        );
    }
    
    return new WP_Error('db_error', 'Failed to save subscription', array('status' => 500));
}


// ============================================
// 2. Contact Form Handler
// ============================================

add_action('rest_api_init', function () {
    register_rest_route('bm/v1', '/contact', array(
        'methods' => 'POST',
        'callback' => 'bm_handle_contact_form',
        'permission_callback' => '__return_true',
    ));
});

function bm_handle_contact_form($request) {
    $name = sanitize_text_field($request->get_param('name'));
    $email = sanitize_email($request->get_param('email'));
    $subject = sanitize_text_field($request->get_param('subject'));
    $message = sanitize_textarea_field($request->get_param('message'));
    
    if (!is_email($email)) {
        return new WP_Error('invalid_email', 'Invalid email address', array('status' => 400));
    }
    
    // Create table for contact messages
    global $wpdb;
    $table_name = $wpdb->prefix . 'bm_contact_messages';
    
    $charset_collate = $wpdb->get_charset_collate();
    $sql = "CREATE TABLE IF NOT EXISTS $table_name (
        id mediumint(9) NOT NULL AUTO_INCREMENT,
        name varchar(100) NOT NULL,
        email varchar(100) NOT NULL,
        subject varchar(200) NOT NULL,
        message text NOT NULL,
        submitted_date datetime DEFAULT CURRENT_TIMESTAMP NOT NULL,
        status varchar(20) DEFAULT 'new' NOT NULL,
        PRIMARY KEY  (id)
    ) $charset_collate;";
    
    require_once(ABSPATH . 'wp-admin/includes/upgrade.php');
    dbDelta($sql);
    
    // Insert message
    $inserted = $wpdb->insert(
        $table_name,
        array(
            'name' => $name,
            'email' => $email,
            'subject' => $subject,
            'message' => $message,
            'submitted_date' => current_time('mysql'),
            'status' => 'new'
        )
    );
    
    if ($inserted) {
        // Save to Flamingo if plugin is active
        if (class_exists('Flamingo_Inbound_Message')) {
            Flamingo_Inbound_Message::add(array(
                'channel' => 'contact-form',
                'subject' => $subject,
                'from' => $name . ' <' . $email . '>',
                'from_email' => $email,
                'from_name' => $name,
                'fields' => array(
                    'name' => $name,
                    'email' => $email,
                    'subject' => $subject,
                    'message' => $message
                ),
                'meta' => array('submitted_date' => current_time('mysql'))
            ));
        }
        
        // EMAIL NOTIFICATION DISABLED - Check Flamingo or Form Submissions menu instead
        // If you want email notifications, uncomment below:
        /*
        $admin_email = get_option('admin_email');
        $email_subject = '📩 New Contact Message - The Bharat Mirror';
        $email_message = "New contact form submission:\n\n";
        $email_message .= "From: $name\n";
        $email_message .= "Email: $email\n";
        $email_message .= "Subject: $subject\n\n";
        $email_message .= "Message:\n$message\n\n";
        $email_message .= "---\n";
        $email_message .= "Submitted: " . current_time('mysql');
        wp_mail($admin_email, $email_subject, $email_message, array("Reply-To: $email"));
        */
        
        return array(
            'success' => true,
            'message' => 'Message sent successfully!'
        );
    }
    
    return new WP_Error('db_error', 'Failed to save message', array('status' => 500));
}


// ============================================
// 3. Admin Menu to View Submissions
// ============================================

add_action('admin_menu', 'bm_add_admin_menus');

function bm_add_admin_menus() {
    add_menu_page(
        'Form Submissions',
        'Form Submissions',
        'manage_options',
        'bm-submissions',
        'bm_subscribers_page',
        'dashicons-email-alt',
        30
    );
    
    add_submenu_page(
        'bm-submissions',
        'Newsletter Subscribers',
        'Subscribers',
        'manage_options',
        'bm-submissions',
        'bm_subscribers_page'
    );
    
    add_submenu_page(
        'bm-submissions',
        'Contact Messages',
        'Contact Messages',
        'manage_options',
        'bm-contact-messages',
        'bm_contact_messages_page'
    );
}

function bm_subscribers_page() {
    global $wpdb;
    $table_name = $wpdb->prefix . 'bm_subscribers';
    $subscribers = $wpdb->get_results("SELECT * FROM $table_name ORDER BY subscribed_date DESC");
    
    echo '<div class="wrap">';
    echo '<h1>Newsletter Subscribers</h1>';
    echo '<p>Total Subscribers: <strong>' . count($subscribers) . '</strong></p>';
    
    if ($subscribers) {
        echo '<table class="wp-list-table widefat fixed striped">';
        echo '<thead><tr><th>ID</th><th>Email</th><th>Subscribed Date</th><th>Status</th></tr></thead>';
        echo '<tbody>';
        foreach ($subscribers as $sub) {
            echo '<tr>';
            echo '<td>' . esc_html($sub->id) . '</td>';
            echo '<td>' . esc_html($sub->email) . '</td>';
            echo '<td>' . esc_html($sub->subscribed_date) . '</td>';
            echo '<td>' . esc_html($sub->status) . '</td>';
            echo '</tr>';
        }
        echo '</tbody></table>';
    } else {
        echo '<p>No subscribers yet.</p>';
    }
    echo '</div>';
}

function bm_contact_messages_page() {
    global $wpdb;
    $table_name = $wpdb->prefix . 'bm_contact_messages';
    $messages = $wpdb->get_results("SELECT * FROM $table_name ORDER BY submitted_date DESC");
    
    echo '<div class="wrap">';
    echo '<h1>Contact Messages</h1>';
    echo '<p>Total Messages: <strong>' . count($messages) . '</strong></p>';
    
    if ($messages) {
        echo '<table class="wp-list-table widefat fixed striped">';
        echo '<thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Subject</th><th>Message</th><th>Date</th></tr></thead>';
        echo '<tbody>';
        foreach ($messages as $msg) {
            echo '<tr>';
            echo '<td>' . esc_html($msg->id) . '</td>';
            echo '<td>' . esc_html($msg->name) . '</td>';
            echo '<td><a href="mailto:' . esc_attr($msg->email) . '">' . esc_html($msg->email) . '</a></td>';
            echo '<td>' . esc_html($msg->subject) . '</td>';
            echo '<td>' . esc_html(substr($msg->message, 0, 100)) . '...</td>';
            echo '<td>' . esc_html($msg->submitted_date) . '</td>';
            echo '</tr>';
        }
        echo '</tbody></table>';
    } else {
        echo '<p>No messages yet.</p>';
    }
    echo '</div>';
}
